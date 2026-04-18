const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String 
    },
    thumbnail: { 
        type: String 
    },  
    duration: { 
        type: String 
    },  
    releaseYear: { 
        type: Number 
    },
    language: { 
        type: String 
    },   
    genre: [{ 
        type: String 
    }],    
    rating: { 
        type: Number, 
        default: 0 
        
    },
    isDelete: { 
        type: Boolean, 
        default: false 
    }
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);
