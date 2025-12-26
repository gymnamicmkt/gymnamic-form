CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`trainingFrequency` text,
	`satisfaction` text,
	`mainObstacle` text,
	`mainProblem` text,
	`usedAppBefore` text,
	`whyStoppedApp` text,
	`mainGoal` text,
	`topPriority` text,
	`awareness` text,
	`attractions` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
