#!/usr/bin/env node

const https = require("https")

function getActivity(user) {
    const myHeaders = new Headers();
    myHeaders.append("User-Agent", "NicolasLiz");
    myHeaders.append("accept", "application/vnd.github+json");
    const url = "https://api.github.com/users/" + user + "/events";
    return fetch(url, { method: "GET", headers: myHeaders})
    .then(response => response.json())
    .catch(error => console.error(error));
}

function displayData(data) {
    data.forEach(value => {
        switch (value.type) {
            case "CommitCommentEvent":
                console.log("-%s a commit comment on %s", value.payload.action, value.repo.name);
                break;

            case "CreateEvent":
                console.log("-created a %s on %s", value.payload.ref_type, value.repo.name);
                break;

            case "DeleteEvent":
                console.log("-deleted a %s on %s", value.payload.ref_type, value.repo.name);
                break;

            case "ForkEvent":
                console.log("-forked the repo %s", value.payload.forkee);
                break;

            case "GollumEvent":
                for (let i = 0; i < value.payload.pages.length; i++) {
                    console.log("-%s %s", value.payload.pages[i][action], value.payload.pages[i]);
                }
                break;

            case "IssueCommentEvent":
                console.log("-%s a comment on %s", value.payload.action, value.repo.name);
                break;
            
            case "IssuesEvent":
                console.log("-%s an issue on %s", value.payload.action, value.repo.name);
                break;

            case "MembersEvent":
                console.log("-%s the use %s on %s", value.payload.action, value.payload.member, value.repo.name);
                break;

            case "PublicEvent":
                console.log("-made the repository %s public", value.repo.name);
                break;

            case "PullRequestEvent":
                console.log("-%s a pull request on %s", value.payload.action, value.repo.name);
                break;

            case "PullRequestReviewEvevt":
                console.log("-%s a pull request review on %s", value.payload.action, value.repo.name);
                break;

            case "PullRequestReviewCommentEvent":
                console.log("-%s a pull request review comment on %s", value.payload.action, value.repo.name);
                break;

            case "PullRequestReviewThreadEvent":
                console.log("-marked a pull request as %s on %s", value.payload.action, value.repo.name);
                break;

            case "PushEvent":
                console.log("-pushed %s commit(s) to %s", value.payload.size, value.repo.name);
                break;

            case "ReleaseEvent":
                console.log("-%s the release %s", value.payload.action, value.release.name);
                break;

            case "SponsorshipEvent":
                console.log("-%s a sponsorship", value.payload.action);
                break;

            case "WatchEvent":
                console.log("-%s the repository %s", value.payload.action, value.repo.name);
                break;

            default:
                console.log(value)
        }
    })
}

const options = process.argv;
if (options.length < 3) {
    console.error("missing username")
} else {
    getActivity(options[2])
        .then(result => displayData(result))
}
