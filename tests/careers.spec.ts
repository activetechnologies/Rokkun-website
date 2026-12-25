/** Careers: the jobs it receives from the server (tests/server.ts gives the twelve in the fixture), the job panel and the application. */
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import list from './fixtures/jobs.json' with { type: 'json' };

const answer = async (page: Page, status: number, body: object) => {
  const sent: Record<string, unknown>[] = [];
  await page.route('**/api/enquiry', (r) => { sent.push(r.request().postDataJSON()); return r.fulfill({ status, json: body }); });
  return sent;
};
const cv = { name: 'cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 sample') };

test('a role opens, and an application with a CV is sent', async ({ page }) => {
  const sent = await answer(page, 200, { sent: true });
  await page.goto('/careers');
  await page.locator('#crGrid .cr-cb').first().click();
  const role = await page.locator('#crDwT').innerText();
  await page.click('#crDwF .btn');
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwF .cr-err')).toHaveText('Please add your name.');
  await page.fill('#crF_name', 'Priya Rao');
  await page.fill('#crF_email', 'priya@example.com');
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwF .cr-err')).toContainText('add your CV');
  await page.setInputFiles('#crCvFile', { ...cv, name: 'cv.zip' });
  await expect(page.locator('#crDwF .cr-err')).toContainText('PDF, Word or text');
  await page.setInputFiles('#crCvFile', cv);
  await expect(page.locator('.cr-cv')).toContainText('cv.pdf');
  expect(sent).toHaveLength(0);
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwT')).toHaveText('Thank you, Priya.');
  expect(sent[0]).toMatchObject({ name: 'Priya Rao', email: 'priya@example.com', need: 'Job application', file: { name: 'cv.pdf' }, website: '' });
  expect(sent[0]!.message).toContain(`Job application: ${role}`);
});

test('a failed application says so and keeps what was typed', async ({ page }) => {
  await answer(page, 502, { error: 'unavailable' });
  await page.goto('/careers');
  await page.click('[data-apply]:visible');
  await page.fill('#crF_name', 'Priya Rao');
  await page.fill('#crF_email', 'priya@example.com');
  await page.fill('#crF_note', 'I would like to build agents that people trust.');
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwF .cr-err')).toContainText('didn’t go through');
  await expect(page.locator('#crF_note')).toHaveValue(/agents/);
});

test('on staging without a key the panel says that nothing was sent', async ({ page }) => {
  await answer(page, 200, { sent: false, preview: true });
  await page.goto('/careers');
  await page.click('[data-apply]:visible');
  await page.fill('#crF_name', 'Priya Rao');
  await page.fill('#crF_email', 'priya@example.com');
  await page.setInputFiles('#crCvFile', cv);
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwT')).toHaveText('Preview only: nothing was sent.');
});

test('the job panel is a pop-up on desktop and a drawer from the bottom on phones', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/careers');
  await page.locator('#crGrid .cr-cb').first().click();
  const panel = page.locator('#crDw .rk-pop-p');
  await expect(page.locator('#crDw')).toHaveClass(/\bon\b/);
  await page.waitForTimeout(600);
  const d = (await panel.boundingBox())!;
  expect(d.x).toBeGreaterThan(100);
  expect(d.y).toBeGreaterThan(0);
  expect(d.y + d.height).toBeLessThan(900);
  await page.keyboard.press('Escape');
  await expect(page.locator('#crDw')).not.toHaveClass(/\bon\b/);

  await page.goto('about:blank'); // crossing 981px on the page itself reloads it for the other layout
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/careers');
  await page.click('[data-apply]:visible');
  await page.waitForTimeout(600);
  const m = (await panel.boundingBox())!;
  expect(m.x).toBe(0);
  expect(m.width).toBe(390);
  expect(Math.round(m.y + m.height)).toBe(844);
  expect(m.y).toBeGreaterThanOrEqual(40);
  await page.click('#crX');
  await expect(page.locator('#crDw')).not.toHaveClass(/\bon\b/);
});

/** Opens Careers with these jobs instead of the twelve; null is a server that fails. */
const withJobs = async (page: Page, jobs: unknown[] | null, hash = '', delay = 0) => {
  await page.route('**/api/jobs', async (r) => {
    if (delay) await new Promise((y) => setTimeout(y, delay));
    return jobs ? r.fulfill({ json: { jobs } }) : r.fulfill({ status: 503, json: { error: 'unavailable' } });
  });
  await page.goto(`/careers${hash}`);
};
const cards = (page: Page) => page.locator('#crGrid .cr-cb');
const phone = { width: 390, height: 844 };

test('the roles, team counts and level filter come from the list received', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const three = [list[0]!, list[6]!, { ...list[11]!, title: 'Graduate engineer, new' }];
  await withJobs(page, three);
  await expect(cards(page)).toHaveCount(3);
  await expect(page.locator('#crCnt')).toHaveText('All openings · 3 roles');
  await expect(page.locator('#crPills button')).toHaveText([/^All roles\s*3$/, /^AI and ML\s*1$/, /^Data and cloud\s*1$/, /^Early careers\s*1$/]); // a team without a role has no button
  await page.locator('#crPills button', { hasText: 'Data' }).click();
  await expect(cards(page)).toHaveCount(1);
  await expect(cards(page)).toContainText('Data engineer');
  await page.locator('#crPills button', { hasText: 'All' }).click();
  await page.click('#crLvB');
  await page.click('#crLvO1');
  await expect(cards(page)).toHaveCount(1);
  await expect(cards(page)).toContainText('Graduate engineer, new');
});

test('a link to a role opens it once the list has arrived', async ({ page }) => {
  await withJobs(page, list, '#role-data', 700);
  await expect(page.locator('#crDwT')).toHaveText('Data engineer');
  await expect(page.locator('#crGone')).toBeHidden();
});

test('a link to a role that is gone says so and shows the others', async ({ page }) => {
  await withJobs(page, list.slice(0, 2), '#role-data');
  await expect(page.locator('#crGone')).toHaveText('That role is no longer open. Here are the roles we have now.');
  await expect(page.locator('#crGone')).toBeInViewport();
  await expect(cards(page)).toHaveCount(2);
  await expect(page.locator('#crDw')).not.toHaveClass(/\bon\b/);
  await expect(page.locator('#crGone')).toBeFocused(); // so that a screen reader reads it
  await cards(page).first().click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#crGone')).toBeHidden(); // it has been read
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the invitation and the line about a closed role are accessible, ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    for (const [jobs, part] of [[[], '#crNone'], [list.slice(0, 2), '#crGone']] as const) {
      await page.goto('about:blank');
      await page.unrouteAll();
      await withJobs(page, [...jobs], '#role-data');
      await expect(page.locator(part)).toBeVisible();
      expect((await new AxeBuilder({ page }).include(part).analyze()).violations.map((v) => v.id)).toEqual([]);
    }
  });
}

test('a list that arrives late never replaces a form someone is filling in', async ({ page }) => {
  await withJobs(page, list, '#role-data', 1500);
  await page.click('[data-apply]:visible');
  await page.fill('#crF_name', 'Priya Rao');
  await expect(cards(page)).toHaveCount(12);
  await expect(page.locator('#crF_name')).toHaveValue('Priya Rao');
});

test('on a phone, the fit tool closes when it turns out that no job is open', async ({ page }) => {
  await page.setViewportSize(phone);
  await withJobs(page, [], '', 1500);
  await page.click('#cmGo');
  await expect(page.locator('#cmMatch')).toHaveClass(/\bon\b/);
  await expect(page.locator('#crNone')).toBeVisible();
  await expect(page.locator('#cmMatch')).not.toHaveClass(/\bon\b/);
});

test('the experience a role asks for is shown as it was written', async ({ page }) => {
  await withJobs(page, [{ ...list[0]!, years: [0, 3] }], `#role-${list[0]!.id}`);
  await expect(page.locator('.cr-sh-f')).toContainText('0 to 3 years');
});

test('a link that cannot be opened is asked for again', async ({ page }) => {
  const sent = await answer(page, 200, { sent: true });
  await withJobs(page, list);
  await page.click('[data-apply]:visible');
  await page.fill('#crF_name', 'Priya Rao');
  await page.fill('#crF_email', 'priya@example.com');
  await page.fill('#crF_link', 'example.com/a, github.com/a');
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwF .cr-err')).toHaveText('Please add one link, such as github.com/your-name. Others can go in the note.');
  expect(sent).toHaveLength(0);
});

for (const [name, size, jobs] of [['on a computer', { width: 1440, height: 900 }, []], ['on a phone', phone, []], ['when the list fails', { width: 1440, height: 900 }, null]] as const) {
  test(`with no jobs, the search, filters and fit tool are hidden and the CV invitation opens the form, ${name}`, async ({ page }) => {
    await page.setViewportSize(size);
    await withJobs(page, jobs && [...jobs], '#role-data');
    const none = page.locator('#crNone');
    await expect(none).toBeVisible();
    await expect(none).toBeInViewport();
    await expect(none).toContainText('No open roles right now');
    await expect(none).toContainText('Send us your CV. An engineer reads every one, and we write to you when a role fits.');
    for (const s of ['.cr-tools', '#crGrid', '#roles .cr-con', '#roles .cm-fit', '#roles .ab-intro', '#roles .sf-ask', '#crGone']) await expect(page.locator(s).filter({ visible: true })).toHaveCount(0);
    await none.locator('.btn').click();
    await expect(page.locator('#crDwT')).toHaveText('Tell us what you’d build');
    await expect(page.locator('#crCvFile')).toBeAttached();
  });
}

test('a list that never arrives ends in the same invitation', async ({ page }) => {
  await withJobs(page, list, '', 9000);
  await expect(page.locator('#crNone')).toBeHidden();
  await expect(page.locator('#crNone')).toBeVisible({ timeout: 8000 });
});

const fromContact = (page: Page, text: string) => page.addInitScript((t) => { if (!sessionStorage.getItem('seen')) { sessionStorage.setItem('seen', '1'); sessionStorage.setItem('rk-careers-note', JSON.stringify({ text: t, file: '' })); } }, text);

test('text from the contact page runs the matcher once the list is there', async ({ page }) => {
  await fromContact(page, '4 years as a data engineer with SQL, Python, Airflow pipelines and Snowflake.');
  await withJobs(page, list, '#match', 700);
  await expect(page.locator('#crRes')).toContainText('Data engineer');
  await expect(cards(page).first()).toContainText('Data engineer');
});

test('text from the contact page goes into the application when no job is open', async ({ page }) => {
  await fromContact(page, 'I test software for hospitals.');
  await withJobs(page, [], '#match');
  await expect(page.locator('#crNone')).toBeInViewport();
  await page.click('#crNone .btn');
  await expect(page.locator('#crF_note')).toHaveValue('I test software for hospitals.');
});

test('HTML in a job is shown as text, and an unknown skill or team does not break the page', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const bad = '<img src=x onerror="window.hit=1"><b>Bold</b>';
  await withJobs(page, [
    { ...list[0]!, id: 'odd', title: bad, line: bad, about: bad, do: [bad], nice: [], team: 'space', teamName: bad, location: bad, req: ['quantum', 'constructor'], opt: [], tags: ['c++', '('] },
    { id: 'bare', title: 'Bare role' }, null, { title: 'No id' }, list[6]!,
  ]);
  await expect(cards(page)).toHaveCount(3);
  await expect(cards(page).first().locator('h3')).toHaveText(bad);
  await page.evaluate(() => { (document.getElementById('crTa') as HTMLTextAreaElement).value = 'I write C++ and Python and build data pipelines with SQL.'; document.getElementById('crGo')!.click(); });
  await expect(page.locator('#crCnt')).toContainText('Sorted by your fit');
  await expect(page.locator('#crGrid')).not.toContainText(/NaN|undefined/);
  await page.keyboard.press('Escape');
  await page.locator('#role-odd .cr-cb').click();
  await expect(page.locator('#crDwT')).toHaveText(bad);
  await expect(page.locator('#crDwB h4')).toHaveText(['What you’ll do', 'What you’ll bring']); // nothing under "Nice to have", so no headline
  await page.keyboard.press('Escape');
  await page.locator('#role-bare .cr-cb').click();
  await expect(page.locator('#crDwT')).toHaveText('Bare role');
  await expect(page.locator('#crDwB')).not.toContainText(/NaN|undefined/);
  expect(await page.evaluate(() => 'hit' in window)).toBe(false);
  expect(errors).toEqual([]);
});

test('an application sends the job id, link, note, fit and the tick box', async ({ page }) => {
  const sent = await answer(page, 200, { sent: true });
  await withJobs(page, list);
  await page.fill('#crTa', '4 years as a data engineer with SQL, Python, Airflow pipelines and Snowflake.');
  await page.click('#crGo');
  await page.locator('#role-data .cr-cb').click();
  await page.click('#crDwF .btn');
  await page.fill('#crF_name', 'Priya Rao');
  await page.fill('#crF_email', 'priya@example.com');
  await page.fill('#crF_link', 'example.com/priya');
  await page.fill('#crF_note', 'I like clean data.');
  await page.check('#crFm [name=pool]');
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwT')).toHaveText('Thank you, Priya.');
  const a = sent[0]!.application as { fit: number };
  expect(a).toEqual({ job: 'data', link: 'https://example.com/priya', note: 'I like clean data.', fit: a.fit, keep: true });
  expect(a.fit).toBeGreaterThan(44);
  expect(sent[0]!.message).toContain(`(${a.fit}%)`); // the words stay as they were, for an older Deskmate
  expect(sent[0]!.message).toContain('Keep for future roles: yes');

  await page.keyboard.press('Escape');
  await page.locator('[data-apply]').filter({ visible: true }).first().click();
  await page.fill('#crF_name', 'Priya Rao');
  await page.fill('#crF_email', 'priya@example.com');
  await page.fill('#crF_note', 'I would like to build agents.');
  await page.click('#crDwF .btn');
  await expect(page.locator('#crDwT')).toHaveText('Thank you, Priya.');
  expect(sent[1]!.application).toEqual({ job: '', link: '', note: 'I would like to build agents.', fit: null, keep: false });
});
