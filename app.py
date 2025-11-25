from flask import Flask, render_template
import feedparser

app = Flask(__name__)

RSS_FEED_URL = "https://static.cricinfo.com/rss/livescores.xml"

@app.route('/')
def index():
    feed = feedparser.parse(RSS_FEED_URL)
    matches = []
    for entry in feed.entries:
        matches.append({
            'title': entry.title,
            'link': entry.link,
            'description': entry.description
        })
    return render_template('index.html', matches=matches)

if __name__ == '__main__':
    app.run(debug=True)
