import { Migration } from '@mikro-orm/migrations'

export class Migration20261205120953 extends Migration {
  override name = 'Migration20261205120953'

  override up(): void | Promise<void> {
    this.addSql(`pragma foreign_keys = off;`)
    this.addSql(
      `create table \`column__temp_alter\` (\`id\` text not null primary key, \`created_at\` datetime not null, \`updated_at\` datetime not null, \`label\` text null, \`icon\` text null, \`color\` text null, \`order\` integer not null, \`hide_delay\` integer null, \`size\` text not null default 'medium');`
    )
    this.addSql(
      `insert into \`column__temp_alter\` select \`id\`, \`created_at\`, \`updated_at\`, \`label\`, \`icon\`, \`color\`, \`order\`, \`hide_delay\`, 'medium' as \`size\` from \`column\`;`
    )
    this.addSql(`drop table \`column\`;`)
    this.addSql(`alter table \`column__temp_alter\` rename to \`column\`;`)
    this.addSql(`pragma foreign_keys = on;`)
  }

  override down(): void | Promise<void> {
    this.addSql(`pragma foreign_keys = off;`)
    this.addSql(
      `create table \`column__temp_alter\` (\`color\` text null, \`created_at\` datetime not null, \`hide_delay\` integer null, \`icon\` text null, \`id\` text not null primary key, \`label\` text null, \`order\` integer not null, \`updated_at\` datetime not null);`
    )
    this.addSql(
      `insert into \`column__temp_alter\` select \`color\`, \`created_at\`, \`hide_delay\`, \`icon\`, \`id\`, \`label\`, \`order\`, \`updated_at\` from \`column\`;`
    )
    this.addSql(`drop table \`column\`;`)
    this.addSql(`alter table \`column__temp_alter\` rename to \`column\`;`)
    this.addSql(`pragma foreign_keys = on;`)
  }
}
