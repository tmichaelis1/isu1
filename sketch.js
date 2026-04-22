// Interactive Max Bill–style triangles
// Click any triangle to change its color

let tris = [];

function setup() {
  createCanvas(500, 500);
  noStroke();

  // define triangles (color + vertices)
  tris = [
    // black center
    {c: color(0), pts:[250,0, 0,250, 500,250]},

    // top (light)
    {c: color(200,200,250), pts:[100,250, 250,0, 300,50]},
    {c: color(250,200,210), pts:[200,250, 300,50, 350,100]},
    {c: color(250,205,190), pts:[300,250, 350,100, 400,150]},
    {c: color(250,250,150), pts:[400,250, 400,150, 450,200]},

    // bottom (dark)
    {c: color(0,0,200), pts:[0,250, 100,250, 250,500]},
    {c: color(150,0,200), pts:[100,250, 200,250, 300,450]},
    {c: color(200,0,0), pts:[200,250, 300,250, 350,400]},
    {c: color(250,100,0), pts:[300,250, 400,250, 400,350]},
    {c: color(0,150,0), pts:[400,250, 500,250, 450,300]},

    // white
    {c: color(255), pts:[100,250, 250,500, 300,450]},
    {c: color(255), pts:[200,250, 300,450, 350,400]},
    {c: color(255), pts:[300,250, 350,400, 400,350]},
    {c: color(255), pts:[400,250, 400,350, 450,300]}
  ];
}

function draw() {
  background(220);

  for (let t of tris) {
    fill(t.c);
    triangle(...t.pts);
  }
}

// detect click inside triangle
function mousePressed() {
  for (let t of tris) {
    if (pointInTriangle(mouseX, mouseY, ...t.pts)) {
      t.c = color(random(255), random(255), random(255));
    }
  }
}

// barycentric technique
function pointInTriangle(px, py, x1,y1, x2,y2, x3,y3) {
  let d = (y2 - y3)*(x1 - x3) + (x3 - x2)*(y1 - y3);
  let a = ((y2 - y3)*(px - x3) + (x3 - x2)*(py - y3)) / d;
  let b = ((y3 - y1)*(px - x3) + (x1 - x3)*(py - y3)) / d;
  let c = 1 - a - b;

  return a >= 0 && b >= 0 && c >= 0;
}
