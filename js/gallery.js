/* images DATA */
const galleryImages = [

  "images/gallery1.jpeg",

  "images/gallery2.jpeg",

  "images/gallery3.jpg",

  "images/gallery4.jpg",

  "images/gallery5.jpg",

  "images/gallery6.jpg",

  "images/gallery7.jpg",

  "images/gallery8.jpg"

];

/* VIDEO DATA */
const galleryVideos = [

  "https://www.youtube.com/embed/O9iWQZLLpZs",

  "https://www.youtube.com/embed/NHp-P_V17IM",

  "https://www.youtube.com/embed/BtM81tj5X3A",

  "https://www.youtube.com/embed/hqwWk4YJN0w",

  "https://www.youtube.com/embed/mNsCSGlanbU",

  "https://www.youtube.com/embed/pb1dOJhnPmE"

];

// images Render

const galleryGrid =
document.getElementById("galleryGrid");

galleryImages.forEach((image) => {

  galleryGrid.innerHTML += `

    <div class="gallery-item">

      <img src="${image}" alt="gallery">

    </div>

  `;

});


/*  VIDEO RENDER */

const videoGrid =
document.getElementById("videoGrid");

galleryVideos.forEach((video) => {

  videoGrid.innerHTML += `

    <div class="video-item">

      <iframe
        src="${video}"
        title="Sadhu Hospital Video"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>

    </div>

  `;

});
