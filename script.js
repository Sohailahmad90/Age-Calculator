function calculateAge() {
      let birthdate = document.getElementById("birthdate").value;
      if (!birthdate) {
        document.getElementById("result").innerHTML = "Please select a date.";
        return;
      }

      let birth = new Date(birthdate);
      let today = new Date();

      let years = today.getFullYear() - birth.getFullYear();
      let months = today.getMonth() - birth.getMonth();
      let days = today.getDate() - birth.getDate();

      if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      }

      if (months < 0) {
        years--;
        months += 12;
      }

      document.getElementById("result").innerHTML =
        `You are <b>${years}</b> years, <b>${months}</b> months, and <b>${days}</b> days old.`;
    }