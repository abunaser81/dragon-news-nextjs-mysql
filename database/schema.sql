CREATE DATABASE IF NOT EXISTS dragon_news CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dragon_news;
CREATE TABLE IF NOT EXISTS news(
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 title VARCHAR(255) NOT NULL,
 slug VARCHAR(255) NOT NULL UNIQUE,
 excerpt TEXT,
 content LONGTEXT NOT NULL,
 category VARCHAR(80) NOT NULL,
 author VARCHAR(120) NOT NULL DEFAULT 'Dragon News Desk',
 image_url TEXT,
 featured TINYINT(1) NOT NULL DEFAULT 0,
 views INT UNSIGNED NOT NULL DEFAULT 0,
 published_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX idx_news_category(category),
 INDEX idx_news_published(published_at)
);
INSERT IGNORE INTO news(title,slug,excerpt,content,category,author,image_url,featured,views) VALUES
('Dragon News launches a faster digital newsroom for Bangladesh','dragon-news-digital-newsroom','A new Next.js and MySQL powered portal.','Dragon News has launched a modern digital newsroom built with Next.js, TypeScript and MySQL.','National','Dragon News Desk','https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80',1,1250),
('Technology startups focus on practical AI for everyday services','technology-startups-practical-ai','Founders are moving from demos to useful products.','Technology startups are focusing on practical artificial intelligence.','Technology','Tech Reporter','https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',1,940),
('National team prepares for a decisive home series','national-team-home-series','Coaches emphasise fitness and fielding.','The national team is preparing for a decisive home series.','Sports','Sports Desk','https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',0,860);
