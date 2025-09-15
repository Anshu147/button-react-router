CREATE TABLE `shopify_sessions` (
	`id` varchar(256) NOT NULL,
	`shop` varchar(256) NOT NULL,
	`state` varchar(256) NOT NULL,
	`is_online` boolean DEFAULT false,
	`scope` varchar(1024),
	`expires` timestamp,
	`access_token` varchar(1024) NOT NULL,
	`user_id` varchar(256),
	`first_name` varchar(256),
	`last_name` varchar(256),
	`email` varchar(256),
	`account_owner` boolean DEFAULT false,
	`locale` varchar(256),
	`collaborator` boolean DEFAULT false,
	`email_verified` boolean DEFAULT false,
	CONSTRAINT `shopify_sessions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `settings` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`shop` varchar(255) NOT NULL,
	`status` enum('on','off') NOT NULL DEFAULT 'off',
	`color` varchar(10) NOT NULL,
	`position` enum('top-left','top-right','bottom-left','bottom-right') NOT NULL DEFAULT 'bottom-right',
	CONSTRAINT `settings_id` PRIMARY KEY(`id`),
	CONSTRAINT `settings_shop_unique` UNIQUE(`shop`)
);
