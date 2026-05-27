function solve() {

    let a = Number(document.getElementById("a1").value);
    let b = Number(document.getElementById("a2").value);
    let c = Number(document.getElementById("a3").value);

    let d = Number(document.getElementById("a4").value);
    let e = Number(document.getElementById("a5").value);
    let f = Number(document.getElementById("a6").value);

    let g = Number(document.getElementById("a7").value);
    let h = Number(document.getElementById("a8").value);
    let i = Number(document.getElementById("a9").value);

    let det =
        a * (e * i - f * h)
      - b * (d * i - f * g)
      + c * (d * h - e * g);

    if (det == 0) {
        alert("Inverse does not exist");
        return;
    }

    let r1 =  (e*i - f*h) / det;
    let r2 = -(b*i - c*h) / det;
    let r3 =  (b*f - c*e) / det;

    let r4 = -(d*i - f*g) / det;
    let r5 =  (a*i - c*g) / det;
    let r6 = -(a*f - c*d) / det;

    let r7 =  (d*h - e*g) / det;
    let r8 = -(a*h - b*g) / det;
    let r9 =  (a*e - b*d) / det;

    document.getElementById("r1").innerHTML = r1.toFixed(2);
    document.getElementById("r2").innerHTML = r2.toFixed(2);
    document.getElementById("r3").innerHTML = r3.toFixed(2);

    document.getElementById("r4").innerHTML = r4.toFixed(2);
    document.getElementById("r5").innerHTML = r5.toFixed(2);
    document.getElementById("r6").innerHTML = r6.toFixed(2);

    document.getElementById("r7").innerHTML = r7.toFixed(2);
    document.getElementById("r8").innerHTML = r8.toFixed(2);
    document.getElementById("r9").innerHTML = r9.toFixed(2);
}