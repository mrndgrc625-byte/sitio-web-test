let videos = [];
let currentVideo = 0;

function setup() {
  createCanvas(800, 800, WEBGL);

  videos[0] = createVideo('assets/video_prueba.mp4');
  videos[1] = createVideo('assets/video_prueba2.mp4');
  videos[2] = createVideo('assets/video_prueba3.mp4');

  for (let v of videos) {
    v.loop();
    v.volume(0);
    v.hide();
  }
}



function draw() {
  background(0);
  ambientLight(255);
  directionalLight(255, 255, 255, 1, 1, -1);
  
  orbitControl();

  push();
  rotateY(frameCount * 0.005);
  texture(videos[currentVideo]);
  sphere(200, 64, 64);
  pop();


  push();
  rotateY(frameCount * 0.02);
  translate(350, 0, 0);
  rotateX(frameCount * 0.03);
  noStroke();
  ambientMaterial(180, 180, 180);        
  specularMaterial(255, 255, 255);     
  shininess(200);                      
  box(40);
  pop();


  push();
  rotateY(frameCount * 0.02 + TWO_PI / 3);
  translate(350, 0, 0);
  rotateX(frameCount * 0.03);
  noStroke();
  emissiveMaterial(0, 180, 80);          
  ambientMaterial(0, 255, 100);    
  specularMaterial(100, 255, 150);      
  shininess(150);
  box(40);
  pop();


  push();
  rotateY(frameCount * 0.02 + (TWO_PI / 3) * 2);
  translate(350, 0, 0);
  rotateX(frameCount * 0.03);
  noStroke();
  emissiveMaterial(0, 80, 255);          
  ambientMaterial(0, 120, 255);      
  specularMaterial(100, 180, 255);    
  shininess(150);
  box(40);
  pop();

  push();
  rotateX(PI / 2);
  translate(-400, -400, -300);

  stroke(0, 255, 200);
  noFill();

  let amp = map(mouseX, 0, width, 10, 100);

  let speed = map(mouseY, 0, height, 2, 20);

  for (let y = 0; y < 800; y += 40) {
    beginShape();
    for (let x = 0; x < 800; x += 40) {
      let z = sin((x + frameCount * speed) * 0.02) *
        cos((y + frameCount * speed) * 0.02) * amp;
      vertex(x, y, z);
    }
    endShape();
  }

  pop();
}


  
function mousePressed() {
  currentVideo++;
  if (currentVideo >= videos.length) {
    currentVideo = 0;
  }


}