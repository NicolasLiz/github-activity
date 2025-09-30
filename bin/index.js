#!/usr/bin/env node

const https = require("https")

function getActivity(user) {
    const myHeaders = new Headers()
    myHeaders.append("User-Agent", "NicolasLiz")
    myHeaders.append("accept", "application/vnd.github+json")
    const url = "https://api.github.com/users/" + user + "/events"
    return fetch(url, { method: "GET", headers: myHeaders})
    .then(response => response.json())
    .catch(error => console.error(error))
}
 
function displayData(data) {
    data.forEach(value => {
        switch (value.type) {
            case "WatchEvent":
                //console.log("\n-%s %s", value.payload.action, value.repo.name)
                //console.log(value)
                break;
            case "PushEvent":
                //console.log("\n-Pushed %s commits to %s", value.payload.size, value.repo.name)
                //console.log(value)
                break;
            case "IssuesEvent":
                //console.log("\n-Submited an issue to %s", value.repo.name)
                //console.log(value)
                break;
            case "PullRequestEvent":
                console.log("\n-Submited pull request ")
                console.log(value)

                break;
            case "IssueCommentEvent":

                break;
            default:
                console.log(value.type)
        }
    })
}

const options = process.argv;
getActivity("kamranahmedse")
.then(result => displayData(result))


// https://api.github.com/users/kamranahmedse/events
