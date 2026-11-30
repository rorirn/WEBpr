// This function changes the care information when a pet is selected.
function showPet(pet, selectedCard) {

    // Get the parts of the page that will change.
    var heading = document.getElementById("care-heading");
    var foodContent = document.getElementById("food-content");
    var vaccineContent = document.getElementById("vaccine-content");
    var scheduleHeading = document.getElementById("schedule-heading");
    var colOne = document.getElementById("col-one");
    var colTwo = document.getElementById("col-two");
    var colThree = document.getElementById("col-three");
    var weekContent = document.getElementById("week-content");

    // Show the cat information.
    if (pet == "cat") {
        heading.textContent = "Caring for a cat";

        foodContent.innerHTML =
            "<p><strong>Complete cat food:</strong> Choose balanced food made for your cat's life stage (kitten or adult). It provides the nutrients cats need in the right amounts.</p>" +
            "<p><strong>Meat-based nutrition:</strong> Cats are obligate carnivores and need nutrients found in animal-based ingredients. Dog food or meat alone does not meet all a cat's nutritional needs.</p>" +
            "<p><strong>Fresh water:</strong> Keep clean water available throughout the day. Wet food can also help increase water intake.</p>" +
            "<p><strong>About milk:</strong> Many cats enjoy the taste, but after weaning many cannot digest lactose well. Cow's milk may cause stomach upset or diarrhea. Fresh water is the best everyday drink. Special cat milk is only an occasional treat. Unweaned kittens need their mother's milk or a kitten milk replacer.</p>";

        scheduleHeading.textContent = "Vaccines";
        colOne.textContent = "Age";
        colTwo.textContent = "Vaccine";
        colThree.textContent = "Why it matters";

        vaccineContent.innerHTML =
            "<div class='table-row'><span>6 to 8 weeks</span><span>FVRCP</span><span>Starts protection while kittens are still developing immunity from their mother</span></div>" +
            "<div class='table-row'><span>9 to 12 weeks</span><span>FVRCP</span><span>Builds on the first dose because young kittens may not respond fully to one dose</span></div>" +
            "<div class='table-row'><span>12 weeks or older</span><span>Rabies</span><span>Protects against rabies, a serious disease that can spread to people</span></div>" +
            "<div class='table-row'><span>Until 16 weeks or older</span><span>FVRCP boosters</span><span>Helps ensure protection once maternal antibodies are less likely to interfere</span></div>";

        weekContent.innerHTML =
            "<article><h4>Day 1</h4><p>Open the carrier in one quiet room and let them come out alone.</p></article>" +
            "<article><h4>Days 2 to 3</h4><p>Show the litter box, food and water, then keep visitors away.</p></article>" +
            "<article><h4>Days 4 to 7</h4><p>Open one more room and play for ten minutes, twice a day.</p></article>" +
            "<article class='week-highlight'><h4>Week 2</h4><p>Book the first vet visit and start a steady routine.</p></article>";
    }

    // Show the dog information.
    else if (pet == "dog") {
        heading.textContent = "Caring for a dog";

        foodContent.innerHTML =
            "<p><strong>Complete food:</strong> Choose balanced food for your dog's age. It provides the nutrients needed for good health.</p>" +
            "<p><strong>Meal portions:</strong> Match the amount to your dog's size and activity to help maintain a healthy weight.</p>" +
            "<p><strong>Treats:</strong> Keep treats small and occasional so they do not replace regular meals.</p>" +
            "<p><strong>Fresh water:</strong> Keep clean water available all day to prevent dehydration.</p>" +
            "<p><strong>Foods to avoid:</strong> Chocolate, grapes, raisins, onions, garlic and xylitol can be toxic to dogs.</p>";

        scheduleHeading.textContent = "Vaccines";
        colOne.textContent = "Age";
        colTwo.textContent = "Vaccine";
        colThree.textContent = "Why it matters";

        vaccineContent.innerHTML =
            "<div class='table-row'><span>6 to 8 weeks</span><span>Core vaccines</span><span>Begins protection against common infectious diseases in puppies</span></div>" +
            "<div class='table-row'><span>9 to 12 weeks</span><span>Core boosters</span><span>Strengthens protection because one early dose may not be enough</span></div>" +
            "<div class='table-row'><span>12 weeks or older</span><span>Rabies</span><span>Protects against rabies, a serious disease that can spread to people</span></div>" +
            "<div class='table-row'><span>Until 16 weeks or older</span><span>Core boosters</span><span>Helps provide reliable protection as the puppy matures</span></div>";

        weekContent.innerHTML =
            "<article><h4>Day 1</h4><p>Prepare a quiet sleeping place with water and a comfortable bed.</p></article>" +
            "<article><h4>Days 2 to 3</h4><p>Begin a simple toilet and feeding routine.</p></article>" +
            "<article><h4>Days 4 to 7</h4><p>Introduce short, calm walks when your vet says it is safe.</p></article>" +
            "<article class='week-highlight'><h4>Week 2</h4><p>Continue training gently and arrange a veterinary check-up.</p></article>";
    }

    // Show the bird information.
    else if (pet == "bird") {
        heading.textContent = "Caring for a bird";

        foodContent.innerHTML =
            "<p><strong>Pellets as the base:</strong> For many pet birds, a quality species-appropriate formulated pellet should make up most of the diet.</p>" +
            "<p><strong>Fresh vegetables:</strong> Offer a variety of bird-safe vegetables daily; introduce new foods gradually.</p>" +
            "<p><strong>Seeds and fruit:</strong> Use seeds in limited amounts because many mixes are high in fat. Offer fruit only in small portions.</p>" +
            "<p><strong>Fresh water:</strong> Replace it every day and wash bowls. Never offer avocado, chocolate, caffeine, alcohol or very salty foods. The right balance differs by species, so ask an avian vet.</p>";

        scheduleHeading.textContent = "Understanding Your Bird's Needs";
        colOne.textContent = "Care need";
        colTwo.textContent = "What it means";
        colThree.textContent = "Why it matters";

        vaccineContent.innerHTML =
            "<div class='table-row'><span>Uninterrupted sleep</span><span>A quiet, dark sleeping period, often around 10–12 hours depending on the species</span><span>Regular sleep supports normal behaviour, health and a stable daily rhythm</span></div>" +
            "<div class='table-row'><span>Bathing and feathers</span><span>Many birds enjoy a shallow bath or a gentle mist with clean water</span><span>Bathing helps keep feathers clean and supports normal feather condition</span></div>" +
            "<div class='table-row'><span>Enrichment and foraging</span><span>Safe toys, chewing materials and chances to search for food</span><span>Mental activity reduces boredom and encourages natural behaviours</span></div>" +
            "<div class='table-row'><span>Social interaction</span><span>Daily attention suited to the bird's species and personality</span><span>Many companion birds are social; suitable interaction supports their emotional wellbeing</span></div>" +
            "<div class='table-row'><span>Avian vet check-ups</span><span>Routine examinations by a veterinarian experienced with birds</span><span>Birds often hide signs of illness, so health problems may not be obvious early</span></div>";

        weekContent.innerHTML =
            "<article><h4>Day 1</h4><p>Place the cage in a quiet, safe room away from drafts.</p></article>" +
            "<article><h4>Days 2 to 3</h4><p>Keep food and water familiar and allow time to settle.</p></article>" +
            "<article><h4>Days 4 to 7</h4><p>Start gentle interaction without forcing contact.</p></article>" +
            "<article class='week-highlight'><h4>Week 2</h4><p>Arrange a check-up with an avian veterinarian.</p></article>";
    }

    // Remove the selected style from all pet cards.
    var cards = document.getElementsByClassName("pet-card");
    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.remove("selected");
    }

    // Highlight the pet card that was clicked.
    selectedCard.classList.add("selected");
}
