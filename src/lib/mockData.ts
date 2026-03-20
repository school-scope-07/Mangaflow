export type Character = {
  id: string;
  name: string;
  description: string;
};

export type Panel = {
  id: string;
  title: string;
  description: string;
  dialogue: string;
  imageLabel: string;
};

export function generateMockPanels(storyIdea: string, characters: Character[]): Panel[] {
  const mainCharacterName = characters[0]?.name || "Mysterious Student";
  const secondCharacterName = characters[1]?.name || "Best Friend";

  const scenes = [
    {
      title: "Scene 1: Classroom",
      description: `${mainCharacterName} sits quietly as the class buzzes with energy.`,
      dialogue: `"Something feels different today..."`,
      imageLabel: "Panel 1"
    },
    {
      title: "Scene 2: Power Revealed",
      description: `A sudden spark surrounds ${mainCharacterName}'s hands during a tense moment.`,
      dialogue: `"Wait... did I just do that?"`,
      imageLabel: "Panel 2"
    },
    {
      title: "Scene 3: Shock and Wonder",
      description: `${secondCharacterName} stares in disbelief as the room glows.`,
      dialogue: `"You have powers. This is real!"`,
      imageLabel: "Panel 3"
    },
    {
      title: "Scene 4: New Beginning",
      description: `${mainCharacterName} steps outside, determined to understand this gift.`,
      dialogue: `"This is only the beginning."`,
      imageLabel: "Panel 4"
    }
  ];

  return scenes.map((scene, index) => ({
    id: `${index + 1}`,
    ...scene,
    description: storyIdea ? `${scene.description} (${storyIdea.slice(0, 60)})` : scene.description
  }));
}
