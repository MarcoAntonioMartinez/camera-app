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

/* Download an img */
function download(img) {
    var link = document.createElement("a");
    link.href = img.src;
    link.download = true;
    link.style.display = "none";
    var evt = new MouseEvent("click", {
        "view": window,
        "bubbles": true,
        "cancelable": true
    });

    document.body.appendChild(link);
    link.dispatchEvent(evt);
    document.body.removeChild(link);
    console.log("Downloading...");
}

/* Download all images in 'imgs'. 
 * Optionaly filter them by extension (e.g. "jpg") and/or 
 * download the 'limit' first only  */
function downloadAll(imgs, ext, limit) {
    /* If specified, filter images by extension */
    if (ext) {
        ext = "." + ext;
        imgs = [].slice.call(imgs).filter(function (img) {
            var src = img.src;
            return (src && (src.indexOf(ext, src.length - ext.length) !== -1));
        });
    }

    /* Determine the number of images to download */
    limit = (limit && (0 <= limit) && (limit <= imgs.length))
        ? limit : imgs.length;

    /* (Try to) download the images */
    for (var i = 0; i < limit; i++) {
        var img = imgs[i];
        console.log("IMG: " + img.src + " (", img, ")");
        download(img);
    }

}

/* Callback for button's "click" event */
function doit() {
    var imgs = document.querySelectorAll("img");
    downloadAll(imgs, "png", -1);
}

/* Create and add a "download" button on the top, left corner */
function addDownloadBtn() {
    var btn = document.createElement("button");
    btn.innerText = "Download all images";
    btn.addEventListener("click", doit);
    btn.style.position = "fixed";
    btn.style.top = btn.style.left = "0px";
    document.body.appendChild(btn);
}
addDownloadBtn();

