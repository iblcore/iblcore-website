// Events: Upcoming or Past, from today's date, so an event moves to Past the
// day after it ends without a rebuild. Each event's list item carries its
// last day (data-end, YYYY-MM-DD); this sets its When filter value
// (data-filter-when) and puts the matching word first among its tags. The
// words come from the When chips (content/news/events/_index.md), so they
// are written once, and may be renamed: the first chip is for events not
// over yet, the second for those that are. It then splits the list in two,
// each under its word as a pink label (card.css, "Events"): upcoming events
// soonest first, past ones most recent first. Without this script the
// cards show neither, in one list, newest first.

(function () {
  const chips = document.querySelectorAll('[data-filter-group="when"]');
  if (chips.length < 2) return;
  const [upcoming, past] = chips;  // by position, so either may be renamed

  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  document.querySelectorAll('[data-end]').forEach((item) => {
    const chip = item.dataset.end < today ? past : upcoming;
    item.dataset.filterWhen = chip.dataset.filterValue;
    const tags = item.querySelector('.tag-list');
    if (!tags) return;
    const tag = document.createElement('li');
    tag.className = 'tag';
    tag.textContent = chip.textContent.trim();
    tags.prepend(tag);
  });

  // The list comes newest first: upcoming events are turned round to
  // soonest first, past ones stay most recent first.
  const list = document.querySelector('[data-end]')?.closest('.card-list');
  if (!list) return;
  const items = Array.from(list.children);
  const groups = [
    [upcoming, items.filter((item) => item.dataset.filterWhen === upcoming.dataset.filterValue).reverse()],
    [past, items.filter((item) => item.dataset.filterWhen === past.dataset.filterValue)],
  ].filter(([, members]) => members.length).map(([chip, members]) => {
    const group = document.createElement('div');
    group.className = 'card-group';
    const label = document.createElement('h2');
    label.className = 'label';
    label.textContent = chip.textContent.trim();
    const part = document.createElement('ul');
    part.className = list.className;
    part.append(...members);
    group.append(label, part);
    return group;
  });
  list.replaceWith(...groups);
})();
