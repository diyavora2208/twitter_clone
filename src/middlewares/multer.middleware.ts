import multer, { diskStorage, FileFilterCallback } from 'multer';
import path from 'path';
import { Request } from 'express';

const storage = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null, 'src/uploads/');
    },
    filename: (req, file, cb) =>{
        const fname : string = file.fieldname +"_"+ Date.now() + path.extname(file.originalname);
        cb(null, fname);
    }
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback)=>{
    const allowedTypes = /png|jpeg|jpg|gif/

    const ext = path.extname(file.originalname).toLowerCase();
    if(allowedTypes.test(ext)){
        cb(null, true);
    }
    else{
        throw new Error("Only images allowed");
    }
}

const upload = multer({
    storage: storage,
    limits: {fileSize: 5 * 1024 * 1024}, // it allows file less than 5MB
    fileFilter: fileFilter,
});

const cpUpload = upload.fields([
    {name: "coverPicture", maxCount: 1}, 
    {name: "profilePicture", maxCount: 1}
]);

export {cpUpload, upload};
