export type AboutDoc = {
	id: string;
	label: string;
	color?: string;
	body: string;
	files?: AboutDoc[];
};

export type AboutCategory = {
	id: string;
	label: string;
	icon: string;
	docs: AboutDoc[];
};

export const aboutCategories: AboutCategory[] = [
	{
		id: 'professional-info',
		label: 'professional-info',
		icon: 'ri-terminal-box-fill',
		docs: [
			{
				id: 'experience',
				label: 'experience',
				color: 'text-salmon',
				body: `I build responsive web interfaces with React and TypeScript. I have over five years of frontend development experience and work at Viscomp in Plovdiv, Bulgaria.

I focus on translating designs into reusable components and making sure layouts and interactions work well across screen sizes.

I also have experience with Next.js and PostgreSQL.`,
			},
			{
				id: 'hard-skills',
				label: 'hard-skills',
				color: 'text-green',
				body: `I use React, TypeScript and JavaScript to build interactive interfaces with reusable components. I also have experience developing web applications with Next.js.

I have worked with PostgreSQL and am familiar with frontend API integration. My backend foundations also include Node.js, PHP and MySQL.

I use HTML, CSS and Tailwind CSS to implement responsive designs, and I also work with Astro for websites.

I have worked with WordPress, PrestaShop, Magento and Shopify.

I use Git and GitHub for version control and pay attention to site performance and on-page SEO fundamentals.`,
			},
			{
				id: 'soft-skills',
				label: 'soft-skills',
				color: 'text-indigo-deep',
				body: `I value clear communication and taking ownership of my work.

I pay attention to details such as spacing, responsive behavior and interaction states. I favor practical solutions and code that is easy for someone else to read and maintain.`,
			},
		],
	},
	{
		id: 'personal-info',
		label: 'personal-info',
		icon: 'ri-user-4-fill',
		docs: [
			{
				id: 'bio',
				label: 'bio',
				color: 'text-salmon',
				body: `Hello! I'm Daniel, a frontend developer working with React and TypeScript. I work at Viscomp in Plovdiv, Bulgaria, and have over five years of frontend development experience.

I enjoy turning designs into responsive interfaces that are easy to use. I also have experience with Next.js and PostgreSQL.`,
			},
			{
				id: 'interests',
				label: 'interests',
				color: 'text-green',
				body: `UI development, responsive layouts, clean component structure, performance and the small details that make a website feel polished.`,
			},
			{
				id: 'education',
				label: 'education',
				color: 'text-indigo-deep',
				body: `From 2017 to 2021, I studied at the Faculty of Mathematics and Informatics at Plovdiv University “Paisii Hilendarski.”

My studies covered informatics and information technology, including programming in C++ and C#, web development with PHP, HTML5 and CSS, databases with MySQL, and SEO fundamentals.`,
				files: [
					{
						id: 'university',
						label: 'university',
						body: `I attended Plovdiv University “Paisii Hilendarski” from 2017 to 2021 at the Faculty of Mathematics and Informatics.

The program looked at how information systems support business processes and decisions, with applications in software development, industry and finance.`,
					},
				],
			},
		],
	},
];

export const defaultCategory = 'personal-info';
export const defaultDoc = 'bio';
