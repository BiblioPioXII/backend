const Folder = require('../models/Folder');
const Image = require('../models/Image');
const cloudinary = require('../utils/cloudinary');
const streamifier = require('streamifier'); 

const createFolder = async (req, res) => {
  try {
    const folder = new Folder({ name: req.body.name });
    await folder.save();
    res.status(201).json(folder);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear carpeta' });
  }
};

const uploadImage = async (req, res) => {
  try {
    const { folderId, folderName } = req.body;

    const streamUpload = (req) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: `aulas_ampliadas/${folderName}` },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });
    };

    const result = await streamUpload(req);

    const image = new Image({
      folder: folderId,
      imageUrl: result.secure_url
    });

    await image.save();
    res.status(201).json(image);
  } catch (err) {
    res.status(500).json({ error: 'Error al subir imagen' });
  }
};

const getFolders = async (req, res) => {
  try {
    const folders = await Folder.find();
    res.json(folders);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener carpetas' });
  }
};

const getImagesByFolder = async (req, res) => {
  try {
    const images = await Image.find({ folder: req.params.folderId });
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener imágenes' });
  }
};

module.exports = {
  createFolder,
  uploadImage,
  getFolders,
  getImagesByFolder
};
