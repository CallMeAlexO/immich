<script lang="ts">
  import { Permission, permissionSummaries } from '@immich/sdk';
  import { Checkbox, IconButton, Label } from '@immich/ui';
  import { mdiChevronDown, mdiChevronUp } from '@mdi/js';
  import { t } from 'svelte-i18n';
  import { SvelteSet } from 'svelte/reactivity';

  interface Props {
    title: string;
    subItems: Permission[];
    selectedItems: Permission[];
    handleSelectItems: (permissions: Permission[]) => void;
    handleDeselectItems: (permissions: Permission[]) => void;
  }

  let { title, subItems, selectedItems, handleSelectItems, handleDeselectItems }: Props = $props();

  let selectAllSubItems = $derived(subItems.filter((item) => selectedItems.includes(item)).length === subItems.length);

  const expandedItems = new SvelteSet<Permission>();

  const handleSelectAllSubItems = () => {
    if (selectAllSubItems) {
      handleDeselectItems(subItems);
    } else {
      handleSelectItems(subItems);
    }
  };

  const handleToggleItem = (permission: Permission) => {
    if (selectedItems.includes(permission)) {
      handleDeselectItems([permission]);
    } else {
      handleSelectItems([permission]);
    }
  };
</script>

<div class="rounded-2xl border bg-subtle p-4 dark:border-black dark:bg-black/30">
  <div class="flex items-center gap-2">
    <Checkbox
      id="permission-{title}"
      size="tiny"
      checked={selectAllSubItems}
      onCheckedChange={handleSelectAllSubItems}
    />
    <Label label={title} for="permission-{title}" class="font-mono text-lg text-primary" />
  </div>
  <div class="mx-6 mt-3 grid grid-cols-1 items-start gap-2 md:grid-cols-2 lg:grid-cols-3">
    {#each subItems as item (item)}
      <div class="flex flex-wrap items-center gap-2">
        <Checkbox
          id="permission-{item}"
          size="tiny"
          checked={selectedItems.includes(item)}
          onCheckedChange={() => handleToggleItem(item)}
        />
        <Label label={item} for="permission-{item}" class="font-mono text-sm" />
        {#if permissionSummaries[item]}
          <IconButton
            icon={expandedItems.has(item) ? mdiChevronUp : mdiChevronDown}
            size="small"
            variant="ghost"
            shape="round"
            color="secondary"
            aria-label={$t('details')}
            aria-expanded={expandedItems.has(item)}
            onclick={() => (expandedItems.has(item) ? expandedItems.delete(item) : expandedItems.add(item))}
          />
        {/if}
        {#if expandedItems.has(item)}
          <ul class="ms-6 w-full list-disc ps-4 text-xs text-gray-500 dark:text-gray-400">
            {#each permissionSummaries[item] ?? [] as summary (summary)}
              <li>{summary}</li>
            {/each}
          </ul>
        {/if}
      </div>
    {/each}
  </div>
</div>
