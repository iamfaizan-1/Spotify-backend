import musicModel from "../models/music.model.js"
import albumModel from "../models/album.model.js"
import jwt from "jsonwebtoken"
import uploadFile from "../services/storage.service.js"


const createMusic = async (req,res)=>{

const {title} = req.body
const file = req.file



const result = await uploadFile(file.buffer.toString('base64'))

const music = await musicModel.create({
    uri:result.url,
    title,
    artist:req.user.id
})


res.status(201).json({
    message:"Music Created successfully",
    music:{
        id:music._id,
        uri:music.uri,
        title:music.title,
        artist:music.artist
    }
})


}

//  get api



const getMusic = async (req,res)=>{
    const musics = await musicModel.find().limit(5).populate("artist","userName email")

// limit method is  used to set the limit of data rendering in the responsse

   res.status(201).json({
    message:"music fetched successfully",
    musics:musics
   }) 
} 


// album

const createAlbum = async(req,res)=>{



const {title,musics} = req.body

const album = await albumModel.create({
    title,
    musics,
    artist:req.user.id
})

res.status(201).json({
    message:"Album created successfully",
    album:{
        id:album._id,
        title:album.title,
        music:album.musics,
        artist:album.artist
    }
})



}

const getAlbum = async(req,res)=>{

const albums = await albumModel.find().select("title artist").populate("artist","userName email")

// the select method is used to specify which field to show

res.status(201).json({
    message:"Album fetched successfully",
    albums:albums
})

}

const getAlbumById = async(req,res)=>{
    const albumId = req.params.id
    const album = await albumModel.findById(albumId).populate("artist","userName email").populate("musics") 
    res.status(201).json({message:"Album fetched successfully",album:album})
}


export default {createMusic,createAlbum,getMusic,getAlbum, getAlbumById}