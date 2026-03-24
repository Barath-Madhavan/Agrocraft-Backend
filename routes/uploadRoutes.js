  // import path from 'path';
  // import express from 'express';
  // import multer from 'multer';
  // const router = express.Router();
  


  // const storage = multer.diskStorage({
  //     destination(req, file, cb) {
  //       const dir = path.join('E:', 'Agrocraft-project', 'backend', 'uploads');

  //        cb(null, dir);
  //     },
  //   filename(req, file, cb) {
  //         cb(
  //             null,
  //             `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
  //        )
  //     },
  // })


  // function checkFileType(file, cb) {
  //     const filetypes = /jpg|jpeg|png|jpeg|webp|jfif/;
  //     const extname = path.extname(file.originalname).toLowerCase();
  //     const mimetype = file.mimetype;
  //     console.log('extname:', extname);
  //     console.log('mimetype:', mimetype);

  //     if (filetypes.test(extname) && filetypes.test(mimetype)) {
  //       return cb(null, true);
  //     } else {
  //       cb('Images only!');
  //     }
  //   }

  // const upload = multer({
  //     storage,
  //     limits: { fileSize: 1024 * 1024 * 5 }, // 5MB
  //     fileFilter: function (req, file, cb) {
  //       checkFileType(file, cb);
  //     },
  //  });


  // router.post('/', upload.single('image'), (req, res, next) => {
  //     try {
  //       if (!req.file) {
  //         throw new Error('No file uploaded');
  //       }
  //       res.send(`/${req.file.path}`);
  //     } catch (error) {
  //       next(error);
  //     }
  //   });

  // router.get('/', (req, res) => {
  //   res.send('This is the upload route');
  // });

  // router.use((error, req, res, next) => {
  //     res.status(500).send({ message: error.message });
  // });

  // export default router;

  // Import necessary modules
  import path from 'path';
import express from 'express';
import multer from 'multer';
import fs from 'fs';
import Supplier from '../models/supplierModel.js';

const router = express.Router();

// Define the upload directory path
const uploadDir = path.join(process.cwd(), 'uploads');

// Create the uploads directory if it doesn't exist
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Set up Multer disk storage
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadDir);
  },
  filename(req, file, cb) {
    cb(null, `image-${Date.now()}${path.extname(file.originalname)}`);
  },
});

// Function to check file type
function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png|webp|jfif/;
  const extname = path.extname(file.originalname).toLowerCase();
  const mimetype = file.mimetype;

  if (filetypes.test(extname) && filetypes.test(mimetype)) {
    return cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only images are allowed.'));
  }
}

// Set up Multer
const upload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 * 5 }, // 5MB
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

// POST route for file upload
// POST route for file upload
router.post('/', upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      throw new Error('No file uploaded');
    }
    const filePath = `/uploads/${req.file.filename}`;

    // Create a new Supplier document with the image path
    const supplier = new Supplier({
      // other fields
      image: filePath
    });

    // Save the new Supplier document to the database
    await supplier.save();

    // Send the file path in the response
    res.send({ filePath });
  } catch (error) {
    next(error); // Pass the error to the error handler middleware
  }
});



// GET route for testing
router.get('/', (req, res) => {
  res.send('This is the upload route');
});

// Error handling middleware
router.use((error, req, res, next) => {
  res.status(500).send({ message: error.message });
});

export default router;



