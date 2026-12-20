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
        !card.featured ? c.style.borderLeft = "1px solid white" : c.style.borderLeft = "5px solid hsl(180, 29%, 50%)";
        c.innerHTML = `<div class="company-logo">
    <span><img src="${card.logo}"></span>
  </div>

  <div class="job-info">
    <div class="company">
      <span>${card.company}</span>
      ${card.new ? `<span class="new">NEW!</span>` : ``}
      ${card.featured ? `<span class="feat">FEATURED</span>` : ``}
    </div>

    <h3>${card.role}</h3>

    <div class="job-details">
      <span>${card.postedAt}</span>
      <span>${card.contract}</span>
      <span>${card.location}</span>
    </div>
  </div>

  <div class="job-tags">
    
  </div>`

  let jobTags:string[] = [card.role, card.level];

  let languagesTools = [...card.languages, ...card.tools];
  jobTags = [...jobTags, ...languagesTools];
  jobTags.forEach(el => {
    let jobTagDiv = c.querySelector(".job-tags") as HTMLElement;
    jobTagDiv.innerHTML += `<span>${el}</span>`;
  })

  jobDiv.appendChild(c);
    });

}

// append to div

renderJobs(data);



