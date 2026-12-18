import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "cineshelf_backend.settings")
django.setup()

from api.models import Movie, ReviewNote

MOVIES = [
    {
        "title": "Dune: Part Two",
        "director": "Denis Villeneuve",
        "release_year": 2024,
        "genre": "Sci-Fi",
        "poster_url": "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        "platform_label": "Prime Video",
        "watch_url": "https://www.primevideo.com/",
        "watched": True,
        "is_favorite": True,
        "cinematographer": "Greig Fraser",
        "format_specs": "70mm IMAX • 1.43:1 • Atmos",
        "review": {
            "rating": 9.4,
            "favorite_scene": "Paul riding the sandworm for the first time in the desert storm.",
            "verdict": "Monumental sci-fi filmmaking with earth-shaking sound design and stark desert framing.",
        },
    },
    {
        "title": "Spirited Away",
        "director": "Hayao Miyazaki",
        "release_year": 2001,
        "genre": "Anime",
        "poster_url": "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
        "platform_label": "Netflix",
        "watch_url": "https://www.netflix.com/",
        "watched": True,
        "is_favorite": True,
        "cinematographer": "Atsushi Okui",
        "format_specs": "35mm Cel • 1.85:1 • 5.1",
        "review": {
            "rating": 9.8,
            "favorite_scene": "The silent train ride across the flooded sea with No-Face.",
            "verdict": "Pure hand-drawn wonder. Every frame feels alive with melancholy and magic.",
        },
    },
    {
        "title": "RRR",
        "director": "S. S. Rajamouli",
        "release_year": 2022,
        "genre": "Action",
        "poster_url": "https://image.tmdb.org/t/p/w500/nEufeZlyAOLqO2brrs0yeF1lgXO.jpg",
        "platform_label": "Netflix",
        "watch_url": "https://www.netflix.com/",
        "watched": True,
        "is_favorite": True,
        "cinematographer": "K. K. Senthil Kumar",
        "format_specs": "4K DI • 2.39:1 • Dolby Atmos",
        "review": {
            "rating": 9.1,
            "favorite_scene": "The interval bridge rescue and Naatu Naatu courtyard dance-off.",
            "verdict": "Maximalist blockbuster cinema operating at full throttle from start to finish.",
        },
    },
    {
        "title": "Andhadhun",
        "director": "Sriram Raghavan",
        "release_year": 2018,
        "genre": "Bollywood",
        "poster_url": "https://image.tmdb.org/t/p/w500/dy3K6hNvwE05siGgiLJcEmkdDW5.jpg",
        "platform_label": "Netflix",
        "watch_url": "https://www.netflix.com/",
        "watched": False,
        "is_favorite": False,
        "cinematographer": "K. U. Mohanan",
        "format_specs": "4K Digital • 2.39:1 • 5.1",
    },
    {
        "title": "Memories of Murder",
        "director": "Bong Joon-ho",
        "release_year": 2003,
        "genre": "Thriller",
        "poster_url": "https://image.tmdb.org/t/p/w500/rxnd8B30M8kS9V15m27s4mR8wF3.jpg",
        "platform_label": "Prime Video",
        "watch_url": "https://www.primevideo.com/",
        "watched": True,
        "is_favorite": False,
        "cinematographer": "Kim Hyung-koo",
        "format_specs": "35mm Film • 1.85:1 • 5.1",
        "review": {
            "rating": 9.5,
            "favorite_scene": "The final lingering gaze straight into the camera.",
            "verdict": "Haunting, darkly comic, and devastatingly patient police procedural.",
        },
    },
    {
        "title": "Past Lives",
        "director": "Celine Song",
        "release_year": 2023,
        "genre": "Indie",
        "poster_url": "https://image.tmdb.org/t/p/w500/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg",
        "platform_label": "JioHotstar",
        "watch_url": "https://www.hotstar.com/",
        "watched": False,
        "is_favorite": True,
        "cinematographer": "Shabier Kirchner",
        "format_specs": "35mm Kodak • 1.85:1 • 5.1",
    },
    {
        "title": "Hereditary",
        "director": "Ari Aster",
        "release_year": 2018,
        "genre": "Horror",
        "poster_url": "https://image.tmdb.org/t/p/w500/p81a02M437C88f0A6vT04z11R9Q.jpg",
        "platform_label": "Prime Video",
        "watch_url": "https://www.primevideo.com/",
        "watched": False,
        "is_favorite": False,
        "cinematographer": "Pawel Pogorzelski",
        "format_specs": "ARRI Alexa • 2.00:1 • 5.1",
    },
    {
        "title": "Oppenheimer",
        "director": "Christopher Nolan",
        "release_year": 2023,
        "genre": "Drama",
        "poster_url": "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
        "platform_label": "JioHotstar",
        "watch_url": "https://www.hotstar.com/",
        "watched": True,
        "is_favorite": False,
        "cinematographer": "Hoyte van Hoytema",
        "format_specs": "65mm IMAX • 2.20:1 • 5.1",
        "review": {
            "rating": 9.0,
            "favorite_scene": "The deafening silence before the Trinity shockwave hits.",
            "verdict": "Edited like a relentless thriller inside a courtroom and a laboratory.",
        },
    },
]


def run_seed():
    created_count = 0
    for item in MOVIES:
        review_data = item.pop("review", None)
        movie, created = Movie.objects.get_or_create(
            title=item["title"],
            release_year=item["release_year"],
            defaults=item,
        )
        if created:
            created_count += 1
            if review_data:
                ReviewNote.objects.create(movie=movie, **review_data)
    print(f"Seed complete. Added {created_count} new movies (total: {Movie.objects.count()}).")


if __name__ == "__main__":
    run_seed()