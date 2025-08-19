/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
    return knex.schema.createTable('emails', table => {
        table.increments('id').primary();
        table.text('to');
        table.text('cc');
        table.text('bcc');
        table.string('subject');
        table.text('body');
        table.timestamps(true, true);
    });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
    return knex.schema.dropTable('emails');
}
