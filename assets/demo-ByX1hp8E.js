var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/bookshelf.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: based on the upstream demo; imports point at files on this shelf, default-exported for the gallery.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { Bookshelf } from "./easy-bookshelf";

const books = [
  { id: 'gatsby', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925, color: '#1f3d36', pages: 280, rating: 4.3, tags: ['Classic', 'Fiction'], type: 'serif' as const, description: 'A summer of parties on Long Island, and the quiet ache behind all that light.' },
  { id: 'pride', title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813, color: '#e8dcc3', pages: 410, rating: 4.6, tags: ['Romance', 'Classic'], type: 'serif' as const, description: 'Wit, misjudgement, and manners: a love story about learning to see people clearly.' },
  { id: 'moby', title: 'Moby-Dick', author: 'Herman Melville', year: 1851, color: '#1d2b4a', pages: 580, rating: 4.0, tags: ['Adventure'], type: 'serif' as const, description: 'A whaling voyage that becomes an obsession, and a long argument with the sea.' },
  { id: 'frankenstein', title: 'Frankenstein', author: 'Mary Shelley', year: 1818, color: '#4a2a45', pages: 300, rating: 4.2, tags: ['Gothic', 'Sci-fi'], type: 'serif' as const, description: 'A scientist makes a creature, then refuses to take responsibility for it.' },
  { id: 'walden', title: 'Walden', author: 'Henry David Thoreau', year: 1854, color: '#7a8f78', pages: 340, rating: 4.1, tags: ['Nature', 'Essays'], type: 'sans' as const, description: 'Two years in a small cabin, and a case for living deliberately.' },
];

export default function Demo() {
  return (
    <div className="w-full py-8 sm:py-12">
      <Bookshelf books={books} ariaLabel="Featured books" />
    </div>
  );
}
`;export{e as default};