const team1 = {
  name: "Warriors",
  wins: 45,
  losses: 20,
};

const team2 = { ...team1 };
team2.wins = 50;
team2.losses = 15;

/* 
Part A: What will team1.wins and team1.losses be after this code runs? Write your prediction as a comment below:

- Prediction: I believe the wins for team1 would be 50 and for loses it would be 15. I think this becuase team2 
is eqaul to team1, meaning any changes made to team2 would affect team1. 

Part B: Fix the code so that team2 is a TRUE COPY of team1. After making your fix, changing team2 should NOT affect team1.
Part C: Verify your fix by logging both team1.wins (should still be 45) and team2.wins (should be 50)
*/
console.log(team1.wins);
console.log(team2.wins);
