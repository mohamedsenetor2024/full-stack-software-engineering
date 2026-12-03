

// 1. Define the CohortMember interface
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

// 2. Create a constant describing yourself
const member: CohortMember = {
    name: "Mohamed",
    location: "Garissa, Kenya",
    goals: [
        "Become a Full Stack Software Engineer",
        "Improve my JavaScript and TypeScript skills",
        "Build real-world web applications",
        "Develop problem-solving skills"
    ],
    githubUrl: "https://github.com/mohamedsenetor2024"
};

// 3. Create the introduce function
function introduce(member: CohortMember): string {
    return `Hello! My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

// 4. Print the introduction
console.log(introduce(member));
