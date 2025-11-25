// script.js

document.addEventListener('DOMContentLoaded', function() {
    function fetchScores() {
        fetch('/scores')
            .then(response => response.json())
            .then(data => {
                const scoresContainer = document.getElementById('scores-container');
                scoresContainer.innerHTML = ''; // Clear existing scores
                data.forEach(score => {
                    const scoreItem = document.createElement('div');
                    scoreItem.classList.add('score-item');
                    scoreItem.innerHTML = `
                        <h2>${score.title}</h2>
                        <p>${score.description}</p>
                        <a href="${score.link}" target="_blank" class="read-more-button">Read More</a>
                    `;
                    scoresContainer.appendChild(scoreItem);
                });
            })
            .catch(error => console.error('Error fetching scores:', error));
    }

    // Fetch scores initially
    fetchScores();

    // Auto-refresh every 30 seconds
    setInterval(fetchScores, 30000);
});
