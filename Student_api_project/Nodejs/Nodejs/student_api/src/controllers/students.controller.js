const mongoose = require("mongoose");
const Student = require("../models/student.model");
const cloudinary = require("../config/cloudinary");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    if (!fileBuffer || !Buffer.isBuffer(fileBuffer)) {
      return reject(new Error("Invalid image file buffer."));
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "student_profiles",
        resource_type: "image",
        timeout: 60000
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        return resolve(result);
      }
    );

    uploadStream.on("error", (streamErr) => reject(streamErr));
    uploadStream.end(fileBuffer);
  });
};

const destroyCloudinaryImage = async (publicId) => {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error("Failed to remove image from Cloudinary:", err);
  }
};

const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (err) {
    next(err);
  }
};

const getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID format."
      });
    }

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with id ${id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (err) {
    next(err);
  }
};

const createStudent = async (req, res, next) => {
  let imageData = null;

  try {
    const { name, course, year } = req.body;

    if (req.file) {
      imageData = await uploadToCloudinary(req.file.buffer);
    }

    const newStudent = await Student.create({
      name,
      course,
      year: String(year),
      profile_image: imageData?.secure_url || "",
      image_public_id: imageData?.public_id || ""
    });

    res.status(201).json({
      success: true,
      message: "Student created successfully.",
      data: newStudent
    });
  } catch (err) {
    if (imageData?.public_id) {
      await destroyCloudinaryImage(imageData.public_id);
    }
    next(err);
  }
};

const updateStudent = async (req, res, next) => {
  let newImage = null;
  let oldPublicIdToDelete = null;

  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student id"
      });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student id ${id} not found.`
      });
    }

    const { name, course, year, remove_image } = req.body;
    const shouldRemoveImage =
      remove_image === true || remove_image === "true";

    const updatePayload = {
      name,
      course,
      year: String(year)
    };

    if (req.file) {
      newImage = await uploadToCloudinary(req.file.buffer);
      oldPublicIdToDelete = student.image_public_id;
      updatePayload.profile_image = newImage.secure_url;
      updatePayload.image_public_id = newImage.public_id;
    } else if (shouldRemoveImage) {
      oldPublicIdToDelete = student.image_public_id;
      updatePayload.profile_image = "";
      updatePayload.image_public_id = "";
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, updatePayload, {
      new: true,
      runValidators: true
    });

    if (oldPublicIdToDelete) {
      await destroyCloudinaryImage(oldPublicIdToDelete);
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      data: updatedStudent
    });
  } catch (err) {
    if (newImage?.public_id) {
      await destroyCloudinaryImage(newImage.public_id);
    }
    next(err);
  }
};

const patchStudent = async (req, res, next) => {
  let newImage = null;
  let oldPublicIdToDelete = null;

  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student id"
      });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student id ${id} not found.`
      });
    }

    const body = req.body || {};
    const updates = {};

    if (body.name !== undefined) {
      if (typeof body.name !== "string" || body.name.trim().length < 2) {
        return res.status(400).json({
          success: false,
          message: "Name must be at least 2 characters."
        });
      }
      updates.name = body.name.trim();
    }

    if (body.course !== undefined) {
      if (typeof body.course !== "string" || body.course.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Course cannot be empty."
        });
      }
      updates.course = body.course.trim();
    }

    if (body.year !== undefined) {
      const parsedYear = Number(body.year);
      if (!Number.isInteger(parsedYear) || parsedYear < 1 || parsedYear > 5) {
        return res.status(400).json({
          success: false,
          message: "Year must be a whole number between 1 and 5."
        });
      }
      updates.year = String(parsedYear);
    }

    const shouldRemoveImage =
      body.remove_image === true || body.remove_image === "true";

    if (req.file) {
      newImage = await uploadToCloudinary(req.file.buffer);
      oldPublicIdToDelete = student.image_public_id;
      updates.profile_image = newImage.secure_url;
      updates.image_public_id = newImage.public_id;
    } else if (shouldRemoveImage) {
      oldPublicIdToDelete = student.image_public_id;
      updates.profile_image = "";
      updates.image_public_id = "";
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields or image provided to update."
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (oldPublicIdToDelete) {
      await destroyCloudinaryImage(oldPublicIdToDelete);
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      data: updatedStudent
    });
  } catch (err) {
    if (newImage?.public_id) {
      await destroyCloudinaryImage(newImage.public_id);
    }
    next(err);
  }
};

const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID format."
      });
    }

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student id ${id} not found.`
      });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);
    if (student.image_public_id) {
      await destroyCloudinaryImage(student.image_public_id);
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully.",
      data: deletedStudent
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent
};
