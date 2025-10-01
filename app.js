  function updateClock() {
      var now = new Date();
      var hour = now.getHours();
      var minutes = now.getMinutes();
      var seconds = now.getSeconds();
      var ampm = "AM";

      if (hour >= 12) {
        ampm = "PM";
      }

      hour = hour % 12;
      if (hour === 0) {
        hour = 12;
      }

      if (hour < 10) {
        hour = "0" + hour;
      }
      if (minutes < 10) {
        minutes = "0" + minutes;
      }
      if (seconds < 10) {
        seconds = "0" + seconds;
      }

      var timeString = hour + ":" + minutes + ":" + seconds + " " + ampm;
      document.getElementById("time").innerHTML = timeString;
    }

    setInterval(updateClock, 1000);
    updateClock();