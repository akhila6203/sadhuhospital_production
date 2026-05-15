
const teamMembers = [

  {
    image: "images/team1.jpg",
    name: "Dr.Nikhil Sadhu",
    degree: `
      BPT,MPT(NEUROLOGY),MIAP
      <br>
      CDNT,CMT,MD
    `,
    hoverTitle: "Senior Physiotherapist"
  },

  {
    image: "images/team2.jpeg",
    name: "Dr.Sai Sankalp Naidu",
    degree: `
      MD,DNB,FICO FIDM <br>
      RADIATION ONCOLOGIST   
    `,
    hoverTitle: "Pain & Palliative Care Specialist"
  },

  {
    image: "images/team3.jpeg",
    name: "Dr.S.Priyanka",
    degree: "MBBS",
    hoverTitle: "Specialized in Critical Care Management."
  },

  {
    image: "images/team4.jpeg",
    name: "Dr.Srilatha",
    degree:  `Chadalavada 
             <br> BPT,MPT(NEUROLOGY)`,
    hoverTitle: "Consultant Physiotherapist"
  },
   {
    image: "images/team4.jpeg",
    name: "Dr.Saleha Fatima",
    degree: "BPT",
    hoverTitle: "Clinical Physiotherapist"
  },
    {
    image: "images/team6.jpeg",
    name: "Dr Kumari Karnala",
    degree:"BPT",
    hoverTitle: "clinical physiotherapist"
  },
    {
    image: "images/team7.jpeg",
    name: "Dr Preethi",
    degree:"BPT",
    hoverTitle: "Clinical physiotherapist"
  },
    {
    image: "images/team8.jpeg",
    name: "Dr.Siddiq",
    degree:"BPT",
    hoverTitle: "Clinical physiotherapist"
  },
    {
    image: "images/team9.jpeg",
    name: "Dr. Deepthi",
    degree: "",
    hoverTitle: ""
  },

];


/* =========================
   CREATE HTML
========================= */

const teamGrid = document.getElementById("teamGrid");


teamMembers.forEach(member => {

  teamGrid.innerHTML += `

    <div class="team-card">

      <!-- IMAGE -->

      <div class="team-image">

        <img src="${member.image}" alt="doctor">

      </div>

      <!-- NORMAL CONTENT -->

      <div class="team-info">

        <h3>${member.name}</h3>

        <h4>${member.degree}</h4>

      </div>

      <!-- HOVER CONTENT -->

      <div class="team-hover">

        <h5>${member.hoverTitle}</h5>

        <div class="team-social">

          <a href="#">
            <i class="fa-brands fa-facebook-f"></i>
          </a>

          <a href="#">
            <i class="fa-brands fa-instagram"></i>
          </a>

          <a href="#">
            <i class="fa-brands fa-linkedin-in"></i>
          </a>

        </div>

      </div>

    </div>

  `;

});