/* SERVICES DATA */

const services = [
  {
    image: "images/service1.jpg",
    title: "Laser Therapy",
    desc: "The term laser is the acronym for Light Amplification by Stimulated Emission of Radiation. LLLT is a non-invasive light source treatment that generates a single wavelength of light.",
  },
  {
    image: "images/service2.jpg",
    title: "Orthopedic Rehabilitation",
    desc: "Physiotherapy that focuses on correcting musculoskeletal deformities and functional impairments.",
  },
  {
    image: "images/service3.jpg",
    title: "Sports Rehabilitation",
    desc: "The ultimate goal of the rehabilitation process is to limit the extent of the injury, reduce or reverse the impairment and functional loss, and prevent, correct or eliminate altogether the disability.",
  },
  {
    image: "images/service4.jpg",
    title: "Palliative Care",
    desc: "Palliative care is a medical specialty that focuses on providing relief from the symptoms, pain, and stress of a serious or chronic illness.",
  },
  {
    image: "images/service5.jpg",
    title: "Critical Care",
    desc: "Explore the latest in critical care medicine, including management of respiratory failure, sepsis, HAI prevention, end-of-life care, and more.",
  },
  {
    image: "images/service6.jpg",
    title: "ICU With Ventilator Support",
    desc: "ICU with ventilator support refers to an intensive care unit that is equipped to provide life-sustaining treatments to patients who require mechanical ventilation to breathe.",
  },
  {
    image: "images/service7.jpg",
    title: "Unweighting Machine for Gait training",
    desc: "An unweighting system is a device or mechanism designed to reduce the weight or load on an object or a person.",
  },
  {
    image: "images/service8.png",
    title: "Tilt Table",
    desc: "A useful device in various settings. Also known as a tilt test table, it’s a specialized medical tool used to diagnose conditions such as orthostatic hypotension, medication-induced orthostatic hypotension, and others.",
  },
  {
    image: "images/service9.jpeg",
    title: "Dry needling, Therapeutic tapping.",
    desc: "A physical therapist inserts thin needles into or near trigger points in muscles to stimulate them and relieve pain.",
  },
  {
    image: "images/service10.jpg",
    title: "Wax Therapy",
    desc: "Wax bath therapy relieves pain and stiffness in the hands and this improves mobility. Learn its uses and side-effects when treating arthritis.",
  },
  {
    image: "images/service11.jpeg",
    title: "Neuro Rehabilitation",
    desc: "A wide range of treatment techniques and approaches from different philosophical backgrounds are utilized in Neurological Rehabilitation.",
  },
  {
    image: "images/service12.jpg",
    title: "Ortho Care",
    desc: "Ortho care physiotherapy that focuses on correcting musculoskeletal deformities and functional impairments.",
  },
  {
    image: "images/service13.jpg",
    title: "Cardiopulmonary Rehabilitation",
    desc: "Cardiopulmonary rehabilitation is a medically supervised program that helps patients with cardiac and/or pulmonary conditions.",
  },
  {
    image: "images/service14.jpg",
    title: "Pediatric rehabilitation.",
    desc: "focuses on the diagnosis, treatment, and management of physical, cognitive, and emotional impairments in children and adolescents.",
  },
  {
    image: "images/service15.jpeg",
    title: "Geriatric Rehabilitation",
    desc: "Aims to restore function or enhance residual functional capacity and improve the quality of life in older people, particularly those with disabling impairments and/or frailty.",
  },
  {
    image: "images/service16.jpg",
    title: "Lifestyle Modification",
    desc: "A part of healthcare that is mainly aimed at healing the injured and helping all age group people to improve performance",
  }
];

/* RENDER SERVICES*/
const servicesGrid =
document.getElementById("servicesGrid");

services.forEach(service => {
  servicesGrid.innerHTML += `
    <div class="service-card">
      <div class="service-image">
        <img src="${service.image}" alt="${service.title}">
      </div>

      <div class="service-content">
        <h3>${service.title}</h3>
        <p>${service.desc}</p>
      </div>
    </div>
  `;

});