function validateForm() {

    let name = document.querySelector('input[placeholder="Full Name"]').value;
    let email = document.querySelector('input[placeholder="Email"]').value;
    let qualification = document.querySelector('input[placeholder="Qualification"]').value;
    let phone = document.querySelector('input[placeholder="Phone Number"]').value;

    if (name === "" || email === "" || qualification === "" || phone === "") {
        alert("Please fill all the fields");
        return false;
    }

    alert("Application submitted successfully!");
    return true;
}
function searchJobs() {

    let searchText = document.getElementById("searchInput").value.toLowerCase();

    let jobs = document.querySelectorAll(".job-card");

    jobs.forEach(function(job) {

        let jobText = job.innerText.toLowerCase();

        if (jobText.includes(searchText)) {
            job.style.display = "block";
        } else {
            job.style.display = "none";
        }

    });
}