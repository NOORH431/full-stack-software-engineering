interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Noor Hassan",
  location: "Dadaab, Kenya",
  goals: [
    "Learn TypeScript",
    "Build full-stack web apps"
  ],
  githubUrl: "https://github.com/NOORH431"
};

function introduce(member: CohortMember): string {
  return `Hi, I am ${member.name} from ${member.location}, and my goals are to ${member.goals.join(" and ")}.`;
}

console.log(introduce(me));
