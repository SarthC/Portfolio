import type { SkillCategory } from '../data/portfolioData';

export default function SkillTreeFallback({
  categories,
}: {
  categories: SkillCategory[];
}) {
  return (
    <div className="skill-tree-fallback">
      {categories.map((category) => (
        <article className="skill-tree-fallback-branch" key={category.name}>
          <h3>{category.name}</h3>
          <ul>
            {category.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
