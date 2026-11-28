const url = 'https://jsearch.p.rapidapi.com/search-v2?query=developer%20jobs%20in%20chicago&num_pages=1&country=us&date_posted=all';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '0247cde4ebmshc4008c01f87f2e1p192fd8jsnc9a264d96113',
		'x-rapidapi-host': 'jsearch.p.rapidapi.com'
	}
};


async function name1() {
    let a = await fetch(url, options);
    let b = await a.json();
    let c = b.data.jobs;
    const employee = document.getElementById("employee");

    c.forEach(element => {
        employee.innerHTML += `
            <div class="job-card">

                <div class="job-title">${element.job_title}</div>

                <div class="details">

                    <div class="logo">
                        <img src="${element.employer_logo}" alt="employer_logo">
                    </div>

                    <div class="employer-name">
                        ${element.employer_name}
                    </div>

                    <div class="employer-website">
                        <a href="${element.employer_website}">
                            Company Website
                        </a>
                    </div>

                    <div class="job-location">
                        ${element.job_location}
                    </div>

                    <div class="job-type">
                        ${element.job_employment_type}
                    </div>

                    <div class="job-remote">
                        ${element.job_is_remote ? "Remote" : "On-site"}
                    </div>

                    <div class="job-salary">
                        ${element.job_salary || "Salary not disclosed"}
                    </div>

                    <div class="job-posted">
                        ${element.job_posted_at}
                    </div>

                    <div class="job-description">
                        ${element.job_description}
                    </div>

                    <div class="job-benefits">
                        ${element.job_benefits_strings || ""}
                    </div>

                    <a href="${element.job_apply_link}" target="_blank">
                        Apply Now
                    </a>

                </div>
            </div>
        `;
    });
}

;
