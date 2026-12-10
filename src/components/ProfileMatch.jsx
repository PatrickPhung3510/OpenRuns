export default function ProfileMatch({ sport, skillLevel, mySports, mySkillLevels }) {
    const reasons = [];

    if (mySports.includes(sport)) {
        reasons.push(sport + ' is one of your favorited sports');
    }
    if (mySkillLevels.includes(skillLevel)) {
        reasons.push('you play at the ' + skillLevel + ' level');
    }

    if (reasons.length === 0) {
        return <p className="profile-match">Based on your profile: Not a match</p>;
    } else if  (reasons.length === 1) {
        return (
            <p className="profile-match">
                Based on your profile: <strong>Good match!</strong> {reasons}
            </p>
        );
    }

    return (
        <p className="profile-match">
            Based on your profile: <strong>Perfect match!!</strong> {reasons.join(' and ')}
        </p>
    );
}