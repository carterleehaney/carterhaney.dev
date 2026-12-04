## `carterhaney.dev`
Repository for my website, showcasing my projects, certifications, and more.

Built with React.js, deployed with Docker.
### Deployment
The server pulls changes itself; there is no CI push step. A systemd user timer on the host runs `deploy/auto-deploy.sh` every 2 minutes, which rebuilds the containers whenever `origin/main` has a commit that hasn't been deployed yet.

One-time setup on the host (with `loginctl enable-linger $USER` so it runs while logged out):
```sh
mkdir -p ~/.config/systemd/user
ln -sf ~/carterhaney.dev/deploy/carterhaney-deploy.{service,timer} ~/.config/systemd/user/
systemctl --user daemon-reload && systemctl --user enable --now carterhaney-deploy.timer
```
Logs: `sudo journalctl _SYSTEMD_USER_UNIT=carterhaney-deploy.service`. Force a deploy now: `systemctl --user start carterhaney-deploy.service`.
