document.addEventListener('DOMContentLoaded', function() {
    const lookupButton = document.getElementById('lookup');
    const lookupCitiesButton = document.getElementById('lookup-cities');
    const countryInput = document.getElementById('country');
    const resultDiv = document.getElementById('result');
    
   
    function fetchData(lookupType = '') {
        const country = countryInput.value.trim();
        let url = `world.php?country=${encodeURIComponent(country)}`;
        
       
        if (lookupType === 'cities') {
            url += '&lookup=cities';
        }
        
      
        resultDiv.innerHTML = '<p>Loading...</p>';
        
        
        fetch(url)
            .then(response => {
                console.log('Response status:', response.status);
                console.log('Response URL:', response.url);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(data => {
                console.log('Data received:', data.substring(0, 100)); // Log first 100 chars
                
                resultDiv.innerHTML = data;
            })
            .catch(error => {
                
                console.error('Fetch error:', error);
                resultDiv.innerHTML = `
                    <p style="color: red;">Error fetching data: ${error.message}</p>
                    <p style="color: #666; font-size: 12px;">
                        Make sure you're accessing this page through a PHP server 
                        (e.g., http://localhost/info2180-lab5/index.html)
                    </p>
                `;
            });
    }
    
    
    lookupButton.addEventListener('click', function(e) {
        e.preventDefault(); // Prevent default button behavior
        fetchData(); // Fetch country data
    });
    
    
    lookupCitiesButton.addEventListener('click', function(e) {
        e.preventDefault(); // Prevent default button behavior
        fetchData('cities'); // Fetch cities data
    });
    
    
    countryInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            lookupButton.click();
        }
    });
});