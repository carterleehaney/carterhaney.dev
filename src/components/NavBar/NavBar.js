import React from 'react';
import './NavBar.css';

// Very barebones navigation outline — stateless and minimal markup.
export default function NavBar() {
	return (
		<nav className="navbar" aria-label="Main navigation">
			<div
				className="navbar-brand"
				style={{ cursor: 'pointer', color: '#fff', textDecoration: 'none', fontWeight: 600 }}
				onClick={() => { window.location.href = '/'; }}
				tabIndex={0}
				role="button"
				aria-label="Go to homepage"
				onKeyPress={e => { if (e.key === 'Enter' || e.key === ' ') window.location.href = '/'; }}
			>
				Carter Haney
			</div>
			
			<div className="navbar-center">
				<ul className="navbar-links">
					<li><a href="/">Home</a></li>
					<li><a href="/certifications">/certifications</a></li>
					<li><a href="/projects">/projects</a></li>
				</ul>
			</div>
		</nav>
	);
}
