const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
// const photo = document.getElementById("photo");
let cnt = 1;


const lbl = document.getElementById("vid");
// console.log(lbl.outerText);
// console.log(lbl.attributes);
// lbl.textContent="Slot " + cnt;

// vidLbl.appendChild(document.createTextNode("Slot " + cnt));

// const main = document.getElementById("main");
// main.appendChild(newCon);

// const currentElem = document.getElementsByTagName("video");
// document.body.insertBefore(main, arrow);

// var button = document.querySelector( ".download" );
// button.addEventListener( "click", saveImageOnButtonClick );

photos = []

photos.push(document.getElementById("photo"));
photos.push(document.getElementById("photo1"));
photos.push(document.getElementById("photo2"));
photos.push(document.getElementById("photo3"));
photos.push(document.getElementById("photo4"));
photos.push(document.getElementById("photo5"));


navigator.mediaDevices
    .getUserMedia({
        video: {
            facingMode: 'environment'
        }
    })
    .then(function (stream) {
        video.srcObject = stream;
    })
    .catch(function (err) {
        console.error("Error accessing the webcam: " + err);
    });

const capture = () => {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataURL = canvas.toDataURL("image/png");
    return dataURL;
};


const captureButton = () => {
    // canvas.width = video.videoWidth;
    // canvas.height = video.videoHeight;
    // canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    // const dataURL = canvas.toDataURL("image/png");
    // capture()
    // photo.src = capture();
    console.log("this is what photos at right button position is " + photos[cnt]);
    photos[cnt].src = capture();




    //add counter use it to change location (the 0,0 in getcontext) then go from there; possibly need the use of a framework for get and post
};

const rightButton = () => {
    // if (cnt > 0 & cnt != 6)
    // cnt = 0;


    lbl.textContent = "Slot AB-13-" + cnt;
    if (cnt < 5) {
        // idkk maybe ill have to make it so i just use ruby or some other framework
        // that has the for looping in html sort of thing to be able to do this thing
        // with the multiple photos
        // photo'${cnt}'.src = capture();
        console.log("this happens " + cnt);
        cnt++;
    } else {
        cnt = 1;
    }

    // return cnt;
};

const leftButton = () => {
    lbl.textContent = "Slot AB-13-" + cnt;
    if (cnt > 1) {
        cnt--;

    } else {
        cnt = 5;
    }

}



// function saveImageOnButtonClick( event ) {

// 				var filename = ( "image-" + Date.now() + ".png" );

// 				// Check to see if the "download" property is defined; while it is
// 				// available in the modern browsers, it doesn't have historical support
// 				// in Internet Explorer.
// 				if ( typeof( button.download ) === "string" ) {

//                     //change canvas to all images
//                     var imgs = document.querySelectorAll("img");
//                     console.log(imgs);

//                     imgs = [].slice.call(imgs).filter(function (img) {
//             var src = img.src;
//             button.href = src;
//             button.download = filename;
//         });

// 					// button.href = canvas.toDataURL();
//                     // button.href = photos;
// 					//button.download = filename;

// 				// Try to fallback to IE-specific methods.
// 				// --
// 				// Credit: https://stackoverflow.com/questions/22665111/download-img-throught-hyperlink-a-in-ie11-using-javascript/22682521
// 				} else if ( navigator.msSaveBlob ) {

// 					navigator.msSaveBlob( canvas.msToBlob(), filename );

// 				} else {

// 					alert( "Downloading is not available for security reasons." );

// 				}

// 			}



function download_files(files) {
  function download_next(i) {
    if (i >= files.length) {
      return;
    }
    var a = document.createElement('a');
    a.href = files[i].download;
    a.target = '_parent';
    // Use a.download if available, it prevents plugins from opening.
    if ('download' in a) {
      a.download = files[i].filename;
    }
    // Add a to the doc for click to work.
    (document.body || document.documentElement).appendChild(a);
    if (a.click) {
      a.click(); // The click method is supported by most browsers.
    } else {
      $(a).click(); // Backup using jquery
    }
    // Delete the temporary link.
    a.parentNode.removeChild(a);
    // Download the next file with a small timeout. The timeout is necessary
    // for IE, which will otherwise only download the first file.
    setTimeout(function() {
      download_next(i + 1);
    }, 500);
  }
  // Initiate the first download.
  download_next(0);
}

function do_dl() {
    var imgs = document.querySelectorAll("img");
                    console.log(imgs);

                    imgs = [].slice.call(imgs).filter(function (img) {
            var src = img.src;
download_files([
    //change date.now to be the text for label of slot somehow
        {download: src, filename: "Slot AB-13-" + cnt}
    ])
                    });
    
}