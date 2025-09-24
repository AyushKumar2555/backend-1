require('dotenv').config()
const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.send('Hello World!')
})
const githubData={
  "login": "AyushKumar2555",
  "id": 124113566,
  "node_id": "U_kgDOB2XSng",
  "avatar_url": "https://avatars.githubusercontent.com/u/124113566?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/AyushKumar2555",
  "html_url": "https://github.com/AyushKumar2555",
  "followers_url": "https://api.github.com/users/AyushKumar2555/followers",
  "following_url": "https://api.github.com/users/AyushKumar2555/following{/other_user}",
  "gists_url": "https://api.github.com/users/AyushKumar2555/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/AyushKumar2555/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/AyushKumar2555/subscriptions",
  "organizations_url": "https://api.github.com/users/AyushKumar2555/orgs",
  "repos_url": "https://api.github.com/users/AyushKumar2555/repos",
  "events_url": "https://api.github.com/users/AyushKumar2555/events{/privacy}",
  "received_events_url": "https://api.github.com/users/AyushKumar2555/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Ayush kumar",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 67,
  "public_gists": 0,
  "followers": 1,
  "following": 3,
  "created_at": "2023-02-01T02:34:25Z",
  "updated_at": "2025-08-21T15:01:44Z"
}
app.get('/twitter', (req, res) => {
    res.send("ayush kumar")
})

app.get('/login', (req, res) => {
    res.send("<h1>pls login here</h1>")
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Chai and backend</h2>")
})
app.get('/github', (req, res) => {
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`)
})