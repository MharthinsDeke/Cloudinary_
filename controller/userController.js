const userModel = require('../model/userModel');
const cloudinary = require('cloudinary');
const fs = require('fs')

exports.createUser = async (req,res) => {
       try {
        const {firstName, lastName, email} =req.body
        const file = req.file 

        const userExist = await userModel.findOne({email: email.toLowerCase()});
        if (userExist) {
            return res.status(400).json({
                message: `User already exists`
            })
        }
    
        const result = await cloudinary.uploader.upload(file.path);
        fs.unlinkSync(file.path);
    

        const image = {
            url: result.secure_url,
            publicId: result.public_id
        }
             const gallery = [];
             for (const file of req.files.gallery) {
                const result = await cloudinary.uploader.upload(file.path);
                fs.unlinkSync(file.path);
                gallery.push({
                    url: result.secure_url,
                    publicId:reult.public_id
                })
             }
             const user = new userModel({
                firstName,
                lastName,
                email: email.toLowerCase(),
                displayPicture,
                gallery
             })
             await user.save();
             res.status(201).json({
                message: `User registered successfully`,
                data: user
             })

       } catch (error) {
        res.status(500).json({
            message: error.message
        })
       }
}