// External dependencies
import React, { useState, useEffect } from 'react';
import {
  InstantSearch,
  SearchBox,
  Hits,
  Configure,
  Pagination
} from 'react-instantsearch';
import algoliasearch from 'algoliasearch/lite';
import { FaGithub, FaLink, FaSearch, FaTimes } from 'react-icons/fa';
import Filters from './components/Filters';
import { withBase } from './lib/paths';
import moment from 'moment';

// Types
interface ItemHit {
  Name: string;
  Media: string;
  "Date Evaluated": string;
  Description: string;
  Topics: string[];
  Tags: string[];
  Category: string;
  GitHub: string;
  URL: string;
}

// Constants
const searchClient = algoliasearch(
  import.meta.env.ALGOLIA_APP_ID,
  import.meta.env.ALGOLIA_SEARCH_ONLY_API_KEY
);

const ALGOLIA_INDEX_NAME = 'Green_Software';
const DEFAULT_PLACEHOLDER_IMAGE = withBase('/placeholder.png');

// Sub-components
const ItemImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => (
  <div className="rounded-full overflow-hidden shrink-0 h-12 w-12 border bg-white">
    <img
      loading="lazy"
      className="w-full h-full object-cover"
      src={src || DEFAULT_PLACEHOLDER_IMAGE}
      alt={alt}
      onError={(e) => { e.currentTarget.src = DEFAULT_PLACEHOLDER_IMAGE }}
    />
  </div>
);

const TopicTags: React.FC<{ topics: string[] }> = ({ topics }) => (
  <div className="flex flex-wrap gap-2">
    {topics?.sort((a, b) => a.localeCompare(b))?.map((topic, index) => (
      <span 
        key={index} 
        className="inline-block rounded-full bg-accent-lighter px-3 py-1 text-xs font-semibold text-primary-dark"
      >
        {topic}
      </span>
    ))}
  </div>
);

const ItemHitComponent: React.FC<{ hit: ItemHit; onSelect: (hit: ItemHit) => void }> = ({ hit, onSelect }) => {
  const formattedDate = hit["Date Evaluated"]
    ? moment(hit["Date Evaluated"]).format('D MMMM YYYY')
    : 'Date not available';

  return (
    <button
      type="button"
      onClick={() => onSelect(hit)}
      className="group flex h-full w-full flex-col rounded-xl border bg-white p-6 text-left shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex w-full flex-1 flex-col">
        <div className="mb-4 flex items-center gap-4">
          <ItemImage src={hit.Media} alt={`${hit.Name} logo`} />
          <div className="min-w-0">
            <p className="mb-1 text-xs font-semibold text-primary">{formattedDate}</p>
            <h3 className="text-lg font-bold leading-tight text-primary-dark transition-colors group-hover:text-primary">{hit.Name}</h3>
          </div>
        </div>

        <p className="mb-6 line-clamp-3 text-sm text-gray-darker">{hit.Description}</p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t pt-4">
          <div className="flex gap-1">
            {hit.GitHub && (
              <a
                href={hit.GitHub}
                aria-label={`${hit.Name} on GitHub`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md p-2 text-gray-darker transition-colors hover:bg-accent-lightest-2 hover:text-primary"
                onClick={(event) => event.stopPropagation()}
              >
                <FaGithub className="text-lg" aria-hidden="true" />
              </a>
            )}
            {hit.URL && (
              <a
                href={hit.URL}
                aria-label={`${hit.Name} website`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md p-2 text-gray-darker transition-colors hover:bg-accent-lightest-2 hover:text-primary"
                onClick={(event) => event.stopPropagation()}
              >
                <FaLink className="text-lg" aria-hidden="true" />
              </a>
            )}
          </div>
          <TopicTags topics={hit.Tags} />
        </div>
      </div>
    </button>
  );
};

const NotionSearch: React.FC = () => {
  const [selectedHit, setSelectedHit] = useState<ItemHit | null>(null);

  useEffect(() => {
    if (!selectedHit) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedHit(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedHit]);

  return (
    <InstantSearch 
      searchClient={searchClient} 
      indexName={ALGOLIA_INDEX_NAME}
      future={{ preserveSharedStateOnUnmount: true }}
    >

      <Configure hitsPerPage={120} />
      <div className="container pb-16 md:pb-20">
        <SearchBox
          placeholder="Search Resources..."
          classNames={{
            root: 'mb-6 lg:mb-8',
            form: 'relative',
            input: 'w-full appearance-none rounded-lg border border-greige bg-white py-3 pl-12 pr-12 text-base text-primary-dark shadow-sm placeholder:text-gray-darker [&::-webkit-search-cancel-button]:hidden',
            submit: 'absolute inset-y-0 left-0 flex w-12 items-center justify-center text-gray-darker hover:text-primary',
            reset: '[&[hidden]]:hidden absolute inset-y-0 right-0 flex w-12 items-center justify-center text-gray-darker hover:text-primary',
            loadingIndicator: 'hidden',
          }}
          submitIconComponent={() => <FaSearch aria-hidden="true" />}
          resetIconComponent={() => <FaTimes aria-hidden="true" />}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8">
          <Filters />

          <div>
            <Hits<ItemHit>
              hitComponent={({ hit }) => (
                <ItemHitComponent hit={hit} onSelect={setSelectedHit} />
              )}
              classNames={{
                list: 'grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3',
                item: 'min-w-0',
              }}
            />
            <Pagination
              padding={2}
              showFirst={false}
              showLast={false}
              classNames={{
                root: 'mt-12',
                noRefinementRoot: 'hidden',
                list: 'flex flex-wrap items-center justify-center gap-2',
                link: 'block rounded-lg border bg-white px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white',
                selectedItem: '[&>a]:border-primary [&>a]:bg-primary [&>a]:text-white',
                disabledItem: '[&>span]:block [&>span]:cursor-not-allowed [&>span]:rounded-lg [&>span]:border [&>span]:bg-gray-light [&>span]:px-4 [&>span]:py-2 [&>span]:text-sm [&>span]:font-bold [&>span]:text-gray-darker',
              }}
            />
          </div>
        </div>
      </div>

      {selectedHit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-darkest-2/60 px-4 py-8"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border bg-white p-6 shadow-2xl md:p-8">
            <button
              type="button"
              onClick={() => setSelectedHit(null)}
              className="absolute right-4 top-4 rounded-md p-2 text-gray-darker transition-colors hover:bg-accent-lightest-2 hover:text-primary"
              aria-label="Close details"
            >
              <FaTimes aria-hidden="true" />
            </button>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 pr-10">
                <ItemImage src={selectedHit.Media} alt={`${selectedHit.Name} logo`} />
                <div>
                  <h2 className="text-2xl font-extrabold text-primary">{selectedHit.Name}</h2>
                  {selectedHit["Date Evaluated"] && (
                    <p className="text-sm text-gray-darker">
                      Evaluated on {moment(selectedHit["Date Evaluated"]).format('D MMMM YYYY')}
                    </p>
                  )}
                </div>
              </div>

              <p className="leading-relaxed text-black">
                {selectedHit.Description || 'No description available.'}
              </p>

              {(selectedHit.Tags?.length || selectedHit.Topics?.length) ? (
                <div className="flex flex-wrap gap-2">
                  {[...(selectedHit.Tags || []), ...(selectedHit.Topics || [])].map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className="inline-flex items-center rounded-full bg-accent-lighter px-3 py-1 text-xs font-semibold text-primary-dark"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="flex flex-wrap gap-3">
                {selectedHit.GitHub && (
                  <a
                    href={selectedHit.GitHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <FaGithub />
                    View on GitHub
                  </a>
                )}
                {selectedHit.URL && (
                  <a
                    href={selectedHit.URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <FaLink />
                    Visit Site
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </InstantSearch>
  );
};


export default NotionSearch;
