// IBL Core list filtering: search box and filter chips (components/filter-bar).
// Within a row of chips any selected value matches; across rows, every row
// with a selection must match. Search ignores case, spaces and punctuation,
// so "brain wide" finds "Brain-wide". Without this script the bar stays
// hidden and the whole list shows.

(function () {
  // Letters and digits only, lower case: "Brain-wide" and "brain wide" meet.
  const loosen = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '');

  document.querySelectorAll('[data-filter-bar]').forEach((bar) => {
    const scope = bar.parentElement;
    const input = bar.querySelector('[data-filter-input]');
    const chips = Array.from(bar.querySelectorAll('[data-filter-group]'));
    const count = scope.querySelector('[data-filter-count]');
    const clear = scope.querySelector('[data-filter-clear]');
    const empty = scope.querySelector('[data-filter-empty]');
    const items = Array.from(scope.querySelectorAll('[data-filter-item]')).map((element) => ({
      element,
      search: loosen(element.dataset.filterSearch || ''),
      values: (group) => (element.getAttribute(`data-filter-${group}`) || '').split(' '),
    }));

    const selected = () => {
      const groups = {};
      chips.forEach((chip) => {
        if (chip.getAttribute('aria-pressed') !== 'true') return;
        (groups[chip.dataset.filterGroup] ||= []).push(chip.dataset.filterValue);
      });
      return groups;
    };

    const apply = () => {
      const query = loosen(input.value);
      const groups = Object.entries(selected());
      let shown = 0;
      items.forEach((item) => {
        const match = (!query || item.search.includes(query)) &&
          groups.every(([group, values]) => values.some((v) => item.values(group).includes(v)));
        item.element.hidden = !match;
        if (match) shown += 1;
      });
      count.innerHTML = `<strong>${shown}</strong> ${shown === 1 ? count.dataset.noun : count.dataset.plural}`;
      clear.hidden = !query && groups.length === 0;
      empty.hidden = shown > 0;
    };

    chips.forEach((chip) => chip.addEventListener('click', () => {
      chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
      apply();
    }));
    input.addEventListener('input', apply);
    clear.addEventListener('click', () => {
      chips.forEach((chip) => chip.setAttribute('aria-pressed', 'false'));
      input.value = '';
      apply();
    });

    bar.hidden = false;
  });
})();
