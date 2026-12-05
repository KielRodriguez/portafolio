interface ProfileProps {
  fullName: string
  role: string
  yearsOfExperience: number
}

function Profile({ fullName, role, yearsOfExperience }: ProfileProps) {
  return (
    <>
        <h1>{fullName}</h1>
        <p>{role}</p>
        <p>Years of Experience: {yearsOfExperience}</p>
    </>
  );
}

export default Profile;