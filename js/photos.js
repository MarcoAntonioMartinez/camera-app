   const video = document.getElementById("video");
        const canvas = document.getElementById("canvas");
        // const photo = document.getElementById("photo");
let cnt = 0;


        const lbl = document.getElementById("vid");
        console.log(lbl.outerText);
        console.log(lbl.attributes);
        lbl.textContent="Slot " + cnt;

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

              lbl.textContent="Slot " + (cnt+1);
            if (cnt < 5) {
                // idkk maybe ill have to make it so i just use ruby or some other framework
                // that has the for looping in html sort of thing to be able to do this thing
                // with the multiple photos
                                // photo'${cnt}'.src = capture();
console.log("this happens " + cnt);
                                cnt++;
            } else {
                cnt = 0;
            }

            // return cnt;
        };

        const leftButton = () => {
            lbl.textContent="Slot " + cnt;
            if (cnt > 0) {
                cnt--;

            } else {
                cnt = 5;
            }
           
        }