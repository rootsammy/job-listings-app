export{}

// variables
let jobDiv = document.querySelector(".jobs-div") as HTMLElement;

interface Job {
    id: number,
    company: string,
    logo: string,
    new: boolean,
    featured: boolean,
    position: string,
    role: string,
    level: string,
    postedAt: string,
    contract: string,
    location: string,
    languages: string[],
    tools: string[]
}

let res = await fetch("data.json");
let data: Job[] = await res.json();

console.log(data);

// function to append jobs to job div

function renderJobs(arr:Job[]): void {
    jobDiv.innerHTML = ``;

    arr.forEach((card) => {
        let c = document.createElement("div");
        c.className = "job-card";
        c.innerHTML = `<div class="company-logo">
    <span><img src="${card.logo}"></span>
  </div>

  <div class="job-info">
    <div class="company">
      <span>${card.company}</span>
      <span class="new">${card.new === true ? 'NEW!' : ''}</span>
      <span class="feat">${card.featured === true ? 'FEATURED!' : ''}</span>
    </div>

    <h3>${card.role}</h3>

    <div class="job-details">
      <span>${card.postedAt}</span>
      <span>${card.contract}</span>
      <span>${card.location}</span>
    </div>
  </div>

  <div class="job-tags">
    <span>Frontend</span>
    <span>Senior</span>
    <span>HTML</span>
    <span>CSS</span>
    <span>JavaScript</span>
  </div>`
  jobDiv.appendChild(c);
    });

}

// append to div

renderJobs(data);