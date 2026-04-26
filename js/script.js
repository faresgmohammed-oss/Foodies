    let count = 0;
    let target = 1287;

    let interval = setInterval(() => {
      count += 10;
      document.getElementById("counter1").innerText = count + "+";

      if (count >= target) {
        clearInterval(interval);
      }
    }, 10);

    let count2 = 0;
    let target2 = 5786;

    let interval2 = setInterval(() => {
      count2 += 10;
      document.getElementById("counter2").innerText = count2 + "+";

      if (count2 >= target2) {
        clearInterval(interval2);
      }
    }, 10);

    let count3 = 0; 
    let target3 =1440;

    let interval3 = setInterval(() => {
      count3 += 10;
      document.getElementById("counter3").innerText = count3 + "+";
            if (count3 >= target3) {
        clearInterval(interval3);
      }
    }, 10);

    let count4 = 0;
    let target4 = 7110;
    let interval4 = setInterval(() => {
      count4 += 1;
      document.getElementById("counter4").innerText = count4 + "+";   
        if (count4 >= target4) {
        clearInterval(interval4);
        }  
    }, 2);