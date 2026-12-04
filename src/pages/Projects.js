import React from 'react';
import './Projects.css';
import NavBar from '../components/NavBar/NavBar';
import Footer from '../components/Footer/Footer';

function Projects() {
	const projects = [
		{
			name: 'Tomoe',
			badge: 'Tooling',
			description: 'Cross-platform Windows administration tool for security analysts and sysadmins.',
			details: 'Runs commands, deploys scripts, and transfers files across multiple Windows hosts over WinRM and SMB.',
			technologies: ['Python', 'PowerShell', 'Windows', 'WinRM', 'SMB', 'impacket'],
			github: 'https://github.com/carterleehaney/Tomoe',
			live: null
		},
		{
			name: 'carterhaney.dev',
			badge: 'Infrastructure',
			description: 'This website.',
			details: 'A React site, containerized with Docker and self-hosted.',
			technologies: ['React.js', 'Docker', 'JavaScript'],
			github: 'https://github.com/carterleehaney/carterhaney.dev',
			live: 'https://carterhaney.dev'
		},
		{
			name: 'Homelab',
			badge: 'Infrastructure',
			description: 'Self-hosted lab for security research and infrastructure experiments.',
			details: 'Proxmox VE on a custom server and a Raspberry Pi 4, connected through a Cisco SF300-24P switch. Runs Windows and Linux VMs and LXC containers for Active Directory, network segmentation, and Docker/Kubernetes work.',
			technologies: ['Proxmox VE', 'Docker', 'Kubernetes', 'Active Directory', 'Cisco IOS'],
			live: null
		},
		{
			name: 'Card Manager',
			badge: 'Applications',
			description: 'Windows desktop app for tracking TCGPlayer card prices.',
			details: 'Pulls card data from the TCGPlayer API, with search, filtering, sorting, and local JSON storage.',
			technologies: ['C#', '.NET 8.0', 'WPF', 'JSON'],
			github: 'https://github.com/carterleehaney/CardManager',
			live: null
		}
	];

	return (
		<div className="projects-page">
			<NavBar />
			<section className="projects-section">
				<div className="projects-content">
					<h1 className="projects-title">/projects</h1>
					<p className="projects-intro">
						Things I've built.
					</p>

					<div className="projects-list">
						{projects.map((project, index) => (
							<article key={index} className="project-card">
								<div className="project-header">
									<h2 className="project-name">{project.name}</h2>
									<div className="project-badges">
										<span className="type-badge">{project.badge}</span>
									</div>
								</div>
								<p className="project-tagline">{project.description}</p>
								<p className="project-description">{project.details}</p>
								<div className="project-technologies">
									{project.technologies.map((tech, techIndex) => (
										<span key={techIndex} className="tech-tag">{tech}</span>
									))}
								</div>
								<div className="project-links">
									{project.github && (
										<a 
											href={project.github}
											className="project-link github"
											target="_blank"
											rel="noopener noreferrer"
										>
											View on GitHub →
										</a>
									)}
									{project.live && (
										<a 
											href={project.live}
											className="project-link live"
											target="_blank"
											rel="noopener noreferrer"
										>
											View Live →
										</a>
									)}
								</div>
							</article>
						))}
					</div>
				</div>
			</section>
			<Footer />
		</div>
	);
}

export default Projects;
