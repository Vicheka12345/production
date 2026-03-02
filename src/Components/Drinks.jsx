import { Card, Avatar } from "flowbite-react";

const team = [
  {
    name: "Bonnie Green",
    role: "CEO & Web Developer",
    img: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/bonnie-green.png",
    desc: "Bonnie drives the technical strategy of the Flowbite platform."
  },
  {
    name: "Jese Leos",
    role: "CTO",
    img: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/jese-leos.png",
    desc: "Jese leads engineering and infrastructure."
  },
  {
    name: "Michael Gough",
    role: "Frontend Developer",
    img: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/michael-gouch.png",
    desc: "Michael builds scalable UI systems."
  },
  {
    name: "Lana Byrd",
    role: "Marketing & Sales",
    img: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/sofia-mcguire.png",
    desc: "Lana drives growth and partnerships."
  },
];

export default function Drinks() {
  return (
    <section className="bg-white dark:bg-gray-900 py-16">
      <div className="max-w-screen-xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900 dark:text-white">
          Our Team
        </h2>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <Card key={index} className="flex flex-col sm:flex-row">
              <Avatar
                img={member.img}
                size="xl"
                rounded
                className="mx-auto sm:mx-0"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-500">{member.role}</p>
                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  {member.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
