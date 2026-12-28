// Timeline tab: people and events from the 2025 civics test.
// Test answers are never typed here. Each entry lists its question numbers (q), and the
// page shows the official question and answers from the main question list.
// Every date and statement was checked against the linked source (s).
(() => {
const NA = 'https://www.archives.gov/milestone-documents/', NPS = 'https://www.nps.gov/';
const S = {
  waro: ['National Park Service', NPS + 'waro/learn/historyculture/timeline-of-the-war-for-independence.htm'],
  abt: ['American Battlefield Trust', 'https://www.battlefields.org/learn/articles/american-revolution-timeline'],
  cw: ['National Park Service', NPS + 'gett/learn/historyculture/civil-war-timeline.htm'],
  am: ['National Archives', 'https://www.archives.gov/founding-docs/amendments-11-27'],
  crs: ['Congressional Research Service', 'https://www.congress.gov/crs_external_products/RS/PDF/RS21405/RS21405.35.pdf']
};
const na = p => ['National Archives', NA + p];

const PEOPLE = {
  franklin: { n: 'Benjamin Franklin', d: '1706–1790', x: 'He helped write the Declaration of Independence, represented the United States in France, and signed the peace treaty that ended the Revolutionary War.', q: [85], s: [['Historical Society of Pennsylvania', 'https://digitallibrary.hsp.org/Detail/entities/ENT.000000054'], ['U.S. Postal Service', 'https://about.usps.com/who/profile/history/pdf/pmg-franklin.pdf']] },
  washington: { n: 'George Washington', d: '1732–1799', x: 'He led the Continental Army in the Revolutionary War, presided over the Constitutional Convention, and was the first president, from 1789 to 1797.', q: [86], s: [['Mount Vernon', 'https://www.mountvernon.org/george-washington/key-facts']] },
  jefferson: { n: 'Thomas Jefferson', d: '1743–1826', x: 'He wrote the Declaration of Independence. He was the first Secretary of State and the third president, from 1801 to 1809.', q: [78, 87], s: [['Monticello', 'https://www.monticello.org/jefferson-timeline/']] },
  jay: { n: 'John Jay', d: '1745–1829', x: 'He wrote some of the Federalist Papers and was the first Chief Justice of the United States.', q: [83], s: [['Federal Judicial Center', 'https://www.fjc.gov/history/judges/jay-john']] },
  madison: { n: 'James Madison', d: '1751–1836', x: 'His plan became the framework for the Constitution. He was the fourth president, from 1809 to 1817.', q: [88, 83], s: [['Encyclopedia Virginia', 'https://encyclopediavirginia.org/entries/madison-james-1751-1836/']] },
  hamilton: { n: 'Alexander Hamilton', d: '1757 (or 1755)–1804', x: 'He was an aide to General Washington and the first Secretary of the Treasury, from 1789 to 1795. Records disagree about his birth year.', q: [89, 83], s: [['U.S. Treasury', 'https://home.treasury.gov/about/history/prior-secretaries/alexander-hamilton-1789-1795'], ['New York Courts history', 'https://history.nycourts.gov/figure/alexander-hamilton']] },
  mott: { n: 'Lucretia Mott', d: '1793–1880', x: 'She worked to end slavery and helped plan the 1848 women’s rights convention at Seneca Falls.', q: [99], s: [['National Park Service', NPS + 'people/lucretia-mott.htm']] },
  truth: { n: 'Sojourner Truth', d: 'about 1797–1883', x: 'She escaped slavery in 1826, then traveled the country speaking against slavery and for women’s rights.', q: [99], s: [['National Park Service', NPS + 'people/sojourner-truth.htm']] },
  lincoln: { n: 'Abraham Lincoln', d: '1809–1865', x: 'He was the 16th president and led the country during the Civil War. He was shot on April 14, 1865, and died the next morning.', q: [94], s: [['National Park Service', NPS + 'people/abraham-lincoln.htm']] },
  stanton: { n: 'Elizabeth Cady Stanton', d: '1815–1902', x: 'She organized the 1848 convention at Seneca Falls and helped write its demand for women’s right to vote.', q: [99], s: [['Library of Congress', 'https://www.loc.gov/collections/elizabeth-cady-stanton-papers/articles-and-essays/timeline/']] },
  stone: { n: 'Lucy Stone', d: '1818–1893', x: 'She was a main organizer of the first National Woman’s Rights Convention in 1850.', q: [99], s: [['National Park Service', NPS + 'people/lucy-stone.htm']] },
  anthony: { n: 'Susan B. Anthony', d: '1820–1906', x: 'She was a leader of the movement for women’s right to vote. She was arrested for voting in the 1872 presidential election.', q: [99], s: [['National Park Service', NPS + 'people/susan-b-anthony.htm']] },
  tubman: { n: 'Harriet Tubman', d: 'about 1822–1913', x: 'She led enslaved people to freedom on the Underground Railroad and also worked for women’s right to vote.', q: [99], s: [['National Archives', 'https://www.archives.gov/research/african-americans/individuals/harriet-tubman']] },
  fdr: { n: 'Franklin D. Roosevelt', d: '1882–1945', x: 'He was the 32nd president, from 1933 until his death in 1945. He is the only president to serve more than two terms.', q: [105], s: [['National Park Service', NPS + 'people/franklin-d-roosevelt.htm']] },
  eisenhower: { n: 'Dwight D. Eisenhower', d: '1890–1969', x: 'He commanded the Allied forces on D-Day in World War II and was the 34th president, from 1953 to 1961.', q: [107], s: [['National Park Service', NPS + 'people/dwight-eisenhower.htm']] },
  king: { n: 'Martin Luther King, Jr.', d: '1929–1968', x: 'He led the Montgomery bus boycott, spoke at the March on Washington, and won the Nobel Peace Prize in 1964. He was assassinated on April 4, 1968.', q: [113], s: [['Library of Congress', 'https://www.loc.gov/item/today-in-history/january-15']] }
};

const ERAS = [
  ['The colonies', [
    { id: 'native', y: 'Before 1600', t: 'American Indians live in America', x: 'American Indians lived here before any Europeans arrived.', q: [74, 117], s: [['USCIS question list', 'https://www.uscis.gov/citizenship/testupdates']] },
    { id: 'africans', y: '1619', d: 'August 1619', t: 'Captive Africans are brought to Virginia', x: 'A ship brought more than 20 captive Africans to Point Comfort, in the English colony of Virginia, where they were sold.', q: [75], s: [['National Park Service', NPS + 'articles/000/arrival-of-the-first-africans-in-1619.htm']] },
    { id: 'mayflower', y: '1620', d: 'November 1620', t: 'Mayflower Compact', x: 'Colonists on the ship Mayflower signed this agreement while anchored off Cape Cod.', q: [14, 73], s: [['Library of Congress', 'https://blogs.loc.gov/law/2020/11/the-400th-anniversary-of-the-mayflower-compact/']] },
    { id: 'orders', y: '1639', d: 'January 14, 1639', t: 'Fundamental Orders of Connecticut', x: 'This document set up the government of the Connecticut colony.', q: [14], s: [['Connecticut History', 'https://connecticuthistory.org/the-fundamental-orders-of-connecticut/']] }
  ]],
  ['The American Revolution', [
    { id: 'taxes', y: '1764–1767', t: 'Britain passes new taxes', x: 'Britain’s Parliament passed the Sugar Act (1764), the Stamp Act (1765), and the Townshend Acts (1767).', q: [77], s: [S.waro, S.abt] },
    { id: 'massacre', y: '1770', d: 'March 5, 1770', t: 'Boston Massacre', x: 'British soldiers fired into a crowd in Boston.', q: [77], s: [S.waro, S.abt] },
    { id: 'teaparty', y: '1773', d: 'December 16, 1773', t: 'Boston Tea Party', x: 'After the Tea Act, colonists dumped British East India Company tea into Boston Harbor.', q: [77], s: [S.waro, S.abt] },
    { id: 'coercive', y: '1774', t: 'Intolerable (Coercive) Acts', x: 'Parliament passed harsh new laws. One of them closed the port of Boston.', q: [77], s: [S.waro, S.abt] },
    { id: 'war', y: '1775', d: 'April 19, 1775', t: 'The Revolutionary War begins', x: 'Fighting began at Lexington and Concord, in Massachusetts. In June, Congress chose George Washington to command the army.', p: ['washington'], q: [76, 86], s: [S.waro, S.abt] },
    { id: 'bunker', y: '1775', d: 'June 17, 1775', t: 'Battle of Bunker Hill', x: 'The British won this early battle but lost more than twice as many soldiers as the Americans.', q: [80], s: [S.abt] },
    { id: 'post', y: '1775', d: 'July 26, 1775', t: 'Franklin becomes first Postmaster General', x: 'The Second Continental Congress appointed Benjamin Franklin.', p: ['franklin'], q: [85], s: [['U.S. Postal Service', 'https://about.usps.com/who/profile/history/pdf/pmg-franklin.pdf']] },
    { id: 'varights', y: '1776', d: 'June 12, 1776', t: 'Virginia Declaration of Rights', x: 'Written by George Mason. Jefferson used its ideas in the Declaration of Independence.', q: [14], s: [['National Archives', 'https://www.archives.gov/founding-docs/virginia-declaration-of-rights']] },
    { id: 'declaration', y: '1776', d: 'July 4, 1776', t: 'Declaration of Independence', x: 'Congress adopted the Declaration, written by Thomas Jefferson. The 13 colonies said they were free from Britain.', p: ['jefferson', 'franklin'], q: [79, 78, 9, 8, 81, 125], s: [na('declaration-of-independence')] },
    { id: 'trenton', y: '1776', d: 'December 25–26, 1776', t: 'Washington crosses the Delaware', x: 'Washington’s army crossed the river at night and won the Battle of Trenton the next day.', p: ['washington'], q: [80], s: [['Mount Vernon', 'https://www.mountvernon.org/encyclopedia/battle-trenton']] },
    { id: 'saratoga', y: '1777', d: 'October 17, 1777', t: 'British surrender at Saratoga', x: 'A British army surrendered in New York. A few months later, France became an American ally.', q: [80], s: [S.abt, S.waro] },
    { id: 'valley', y: '1777–1778', d: 'December 1777 – June 1778', t: 'Valley Forge', x: 'Washington’s army spent a hard winter in camp in Pennsylvania.', p: ['washington'], q: [80], s: [['National Park Service', NPS + 'vafo/learn/historyculture/valley-forge-history-and-significance.htm'], S.abt] },
    { id: 'articles', y: '1781', d: 'March 1, 1781', t: 'Articles of Confederation take effect', x: 'This was the country’s first constitution. Congress adopted it in 1777, and the last state approved it in 1781.', q: [14], s: [na('articles-of-confederation')] },
    { id: 'yorktown', y: '1781', d: 'October 19, 1781', t: 'British surrender at Yorktown', x: 'General Cornwallis surrendered to the Americans and their French allies in Virginia.', p: ['washington'], q: [80], s: [['National Park Service', NPS + 'york/learn/historyculture/history-of-the-siege.htm'], S.abt] },
    { id: 'paris', y: '1783', d: 'September 3, 1783', t: 'The Revolutionary War ends', x: 'In the Treaty of Paris, Britain recognized the United States as an independent nation.', p: ['franklin', 'jay'], q: [76], s: [na('treaty-of-paris')] }
  ]],
  ['A new government', [
    { id: 'religion', y: '1786', d: 'January 1786', t: 'Virginia Statute on Religious Freedom', x: 'Virginia passed the religious freedom law that Jefferson had written. Madison guided it through the legislature.', p: ['jefferson', 'madison'], q: [87], s: [['Monticello', 'https://www.monticello.org/research-education/thomas-jefferson-encyclopedia/virginia-statute-religious-freedom/']] },
    { id: 'compromise', y: '1787', d: 'July 16, 1787', t: 'The Great Compromise', x: 'Every state got equal votes in the Senate. Seats in the House were based on population.', q: [28, 35], s: [['U.S. Senate', 'https://www.senate.gov/about/origins-foundations/senate-and-constitution/great-compromise.htm']] },
    { id: 'constitution', y: '1787', d: 'September 17, 1787', t: 'The Constitution is signed', x: 'The Constitutional Convention met in Philadelphia, with George Washington presiding. The Constitution became law after the ninth state approved it on June 21, 1788.', p: ['washington', 'madison', 'franklin', 'hamilton'], q: [82, 2, 86, 88], s: [na('constitution'), ['National Archives (approval by the states)', 'https://prologue.blogs.archives.gov/2013/06/21/the-real-constitution-day/']] },
    { id: 'federalist', y: '1787–1788', d: 'October 1787 – August 1788', t: 'The Federalist Papers', x: 'Hamilton, Madison, and Jay wrote 85 essays in support of the Constitution. They used the pen name Publius.', p: ['hamilton', 'madison', 'jay'], q: [83, 84], s: [['Government Publishing Office', 'https://bensguide.gpo.gov/m-federalist-papers-1787-1788']] },
    { id: 'first', y: '1789', d: 'April 30, 1789', t: 'Washington becomes the first president', x: 'He took the oath of office in New York City. That year, Alexander Hamilton became the first Secretary of the Treasury.', p: ['washington', 'hamilton'], q: [86, 89], s: [na('president-george-washingtons-first-inaugural-speech'), ['U.S. Treasury', 'https://home.treasury.gov/about/history/prior-secretaries/alexander-hamilton-1789-1795']] },
    { id: 'bank', y: '1791', d: 'February 1791', t: 'First Bank of the United States', x: 'Washington signed the law creating the bank, which was Hamilton’s idea.', p: ['hamilton', 'washington'], q: [89], s: [['Federal Reserve History', 'https://www.federalreservehistory.org/essays/first-bank-of-the-us']] },
    { id: 'rights', y: '1791', d: 'December 15, 1791', t: 'The Bill of Rights', x: 'The first ten amendments were added to the Constitution.', q: [6, 60], s: [na('bill-of-rights')] }
  ]],
  ['The 1800s', [
    { id: 'louisiana', y: '1803', d: 'April 30, 1803', t: 'Louisiana Purchase', x: 'Under President Jefferson, the United States bought about 828,000 square miles of land from France for $15 million.', p: ['jefferson'], q: [90, 87], s: [na('louisiana-purchase-treaty')] },
    { id: '1812', y: '1812–1815', d: 'Declared June 18, 1812', t: 'War of 1812', x: 'The United States fought Britain while James Madison was president. A peace treaty was signed in December 1814, and fighting ended in early 1815.', p: ['madison'], q: [91, 88], s: [na('treaty-of-ghent'), ['Cornell Law School', 'https://www.law.cornell.edu/constitution-conan/article-1/section-8/clause-1/war-of-1812-mexican-war-and-war-powers']] },
    { id: 'banner', y: '1814', d: 'September 1814', t: 'The Star-Spangled Banner', x: 'Francis Scott Key wrote the words after watching the British attack Fort McHenry in Baltimore. It officially became the national anthem in 1931.', q: [123], s: [['Library of Congress', 'https://www.loc.gov/item/today-in-history/september-13']] },
    { id: 'uva', y: '1819', d: 'January 25, 1819', t: 'University of Virginia is founded', x: 'Virginia approved the university that Thomas Jefferson planned. Classes began in 1825.', p: ['jefferson'], q: [87], s: [['University of Virginia', 'https://news.virginia.edu/node/265931'], ['Monticello', 'https://www.monticello.org/encyclopedia/timeline-founding-university-virginia']] },
    { id: 'mexican', y: '1846–1848', t: 'Mexican-American War', x: 'After the war, Mexico gave up land that includes California, Nevada, Utah, and more.', q: [91], s: [na('treaty-of-guadalupe-hidalgo')] },
    { id: 'seneca', y: '1848', d: 'July 19–20, 1848', t: 'Seneca Falls women’s rights convention', x: 'About 300 women and men met in Seneca Falls, New York. The convention called for women’s right to vote.', p: ['stanton', 'mott'], q: [99], s: [['National Park Service', NPS + 'wori/learn/historyculture/the-first-womens-rights-convention.htm'], ['Library of Congress', 'https://www.loc.gov/collections/elizabeth-cady-stanton-papers/articles-and-essays/timeline/']] }
  ]],
  ['The Civil War', [
    { id: 'sumter', y: '1861', d: 'April 12, 1861', t: 'The Civil War begins at Fort Sumter', x: 'Confederate (Southern) forces attacked Fort Sumter in South Carolina, a month after Lincoln became president.', p: ['lincoln'], q: [93, 92], s: [S.cw, na('telegram-announcing-the-surrender-of-fort-sumter')] },
    { id: 'antietam', y: '1862', d: 'September 17, 1862', t: 'Battle of Antietam (Sharpsburg)', x: 'This was the bloodiest single day of the Civil War.', q: [93], s: [S.cw] },
    { id: 'emancipation', y: '1863', d: 'January 1, 1863', t: 'Emancipation Proclamation', x: 'President Lincoln declared slaves free in the areas still fighting against the United States. It did not end slavery everywhere. The 13th Amendment did that.', p: ['lincoln'], q: [95, 94], s: [na('emancipation-proclamation')] },
    { id: 'gettysburg', y: '1863', d: 'July 1–3, 1863', t: 'Battle of Gettysburg', x: 'The Union (North) stopped the Southern army in Pennsylvania in the bloodiest battle of the war.', q: [93], s: [S.cw] },
    { id: 'vicksburg', y: '1863', d: 'July 4, 1863', t: 'Vicksburg surrenders', x: 'After a long siege, the Mississippi city surrendered to General Grant.', q: [93], s: [S.cw] },
    { id: 'address', y: '1863', d: 'November 19, 1863', t: 'Gettysburg Address', x: 'Lincoln gave this speech when a cemetery for the soldiers was dedicated at Gettysburg.', p: ['lincoln'], q: [94], s: [S.cw] },
    { id: 'sherman', y: '1864', d: 'November–December 1864', t: 'Sherman’s March', x: 'General Sherman’s Union army marched through Georgia, from Atlanta to Savannah.', q: [93], s: [['American Battlefield Trust', 'https://www.battlefields.org/learn/articles/shermans-march-sea'], S.cw] },
    { id: 'appomattox', y: '1865', d: 'April 9, 1865', t: 'Surrender at Appomattox', x: 'General Lee surrendered his Southern army to General Grant in Virginia. Other Southern forces surrendered later.', q: [93], s: [na('articles-of-agreement-of-surrender')] },
    { id: 'assassination', y: '1865', d: 'April 14–15, 1865', t: 'Lincoln is assassinated', x: 'John Wilkes Booth shot President Lincoln at Ford’s Theatre in Washington, D.C. Lincoln died the next morning.', p: ['lincoln'], q: [93], s: [S.cw, ['National Park Service (Lincoln)', NPS + 'people/abraham-lincoln.htm']] },
    { id: 'juneteenth', y: '1865', d: 'June 19, 1865', t: 'Juneteenth', x: 'A Union general announced in Texas that all enslaved people there were free. It became a national holiday in 2021.', q: [126], s: [['National Archives', 'https://www.archives.gov/news/topics/juneteenth']] },
    { id: 'a13', y: '1865', d: 'December 6, 1865', t: '13th Amendment ends slavery', x: 'The amendment ended slavery in the whole United States.', q: [96], s: [na('13th-amendment')] }
  ]],
  ['After the Civil War', [
    { id: 'a14', y: '1868', d: 'July 9, 1868', t: '14th Amendment: citizenship', x: 'It made people born or naturalized in the United States, and subject to its jurisdiction, citizens.', q: [97, 68], s: [na('14th-amendment')] },
    { id: 'a15', y: '1870', d: 'February 3, 1870', t: '15th Amendment: men of any race can vote', x: 'It said the vote could not be denied because of race. Many states still found ways to stop Black citizens from voting until the Voting Rights Act of 1965.', q: [98, 63], s: [na('15th-amendment')] },
    { id: 'bulb', y: '1880', d: 'January 27, 1880', t: 'Edison’s light bulb patent', x: 'Thomas Edison received a patent for his electric light bulb.', q: [118], s: [na('thomas-edisons-patent-application-for-the-light-bulb')] },
    { id: 'liberty', y: '1886', d: 'October 28, 1886', t: 'Statue of Liberty is dedicated', x: 'The statue in New York Harbor celebrates the friendship between France and the United States.', q: [120], s: [['National Park Service', NPS + 'stli/learn/historyculture/places_creating_statue.htm']] },
    { id: 'spanish', y: '1898', d: 'April–August 1898', t: 'Spanish-American War', x: 'The United States fought Spain. The peace treaty was signed in December 1898.', q: [91], s: [S.crs] }
  ]],
  ['1900 to 1945', [
    { id: 'flight', y: '1903', d: 'December 17, 1903', t: 'First airplane flight', x: 'Orville and Wilbur Wright flew the first powered airplane at Kill Devil Hills, North Carolina.', q: [118], s: [['National Park Service', NPS + 'wrbr/learn/historyculture/thefirstflight.htm']] },
    { id: 'a16', y: '1913', d: 'February 3, 1913', t: '16th Amendment: income tax', x: 'It gave Congress the power to collect a federal income tax.', q: [71], s: [na('16th-amendment')] },
    { id: 'assembly', y: '1913', d: 'October 7, 1913', t: 'Ford’s moving assembly line', x: 'Henry Ford’s factory in Highland Park, Michigan, began building cars on a moving line.', q: [118], s: [['Ford Motor Company', 'https://media.ford.com/content/fordmedia/fna/us/en/features/game-changer--100th-anniversary-of-the-moving-assembly-line.html']] },
    { id: 'ww1', y: '1917–1918', d: 'April 6, 1917 – November 11, 1918', t: 'United States in World War I', x: 'The United States declared war on Germany after German submarines sank ships and killed Americans.', q: [101, 100], s: [na('address-to-congress-declaration-of-war-against-germany'), S.crs] },
    { id: 'a19', y: '1920', d: 'August 18, 1920', t: '19th Amendment: women can vote', x: 'It said the vote could not be denied because of sex. Some women, including many women of color, were still kept from voting by state laws.', q: [102, 63], s: [na('19th-amendment')] },
    { id: 'crash', y: '1929', d: 'October 28–29, 1929', t: 'Stock market crash and Great Depression', x: 'Stock prices fell sharply. The Great Depression that followed lasted more than ten years.', q: [104, 103], s: [['Federal Reserve History', 'https://www.federalreservehistory.org/essays/stock-market-crash-of-1929'], ['Federal Reserve History (Great Depression)', 'https://www.federalreservehistory.org/essays/great-depression']] },
    { id: 'fdrpres', y: '1933', d: 'March 4, 1933', t: 'Franklin Roosevelt becomes president', x: 'He was president during the Great Depression and most of World War II. He died in office in April 1945.', p: ['fdr'], q: [105], s: [['National Park Service', NPS + 'people/franklin-d-roosevelt.htm']] },
    { id: 'pearl', y: '1941', d: 'December 7, 1941', t: 'Japan attacks Pearl Harbor', x: 'The next day, the United States declared war on Japan and entered World War II.', p: ['fdr'], q: [106, 100], s: [na('joint-address-to-congress-declaration-of-war-against-japan')] },
    { id: 'dday', y: '1944', d: 'June 6, 1944', t: 'D-Day', x: 'Allied forces led by General Eisenhower landed in France.', p: ['eisenhower'], q: [107], s: [na('general-eisenhowers-order-of-the-day')] },
    { id: 'ww2end', y: '1945', d: 'May 1945 and September 2, 1945', t: 'World War II ends', x: 'Germany surrendered in May. Japan signed its surrender on September 2.', q: [100], s: [S.crs, na('surrender-of-japan')] }
  ]],
  ['1945 to 2000', [
    { id: 'coldwar', y: '1947–1991', t: 'The Cold War', x: 'The United States and the Soviet Union were rivals for more than 40 years. President Truman promised in 1947 to resist communism. The Soviet Union broke up in 1991.', q: [108, 109], s: [na('truman-doctrine'), ['Smithsonian', 'https://americanhistory.si.edu/subs/history/timeline/end/index.html']] },
    { id: 'korea', y: '1950–1953', d: 'June 25, 1950 – July 27, 1953', t: 'Korean War', x: 'The war began when North Korea attacked South Korea. The fighting ended while Eisenhower was president.', p: ['eisenhower'], q: [110, 100, 107], s: [na('armistice-agreement-restoration-south-korean-state')] },
    { id: 'a22', y: '1951', d: 'February 27, 1951', t: '22nd Amendment: two terms for presidents', x: 'No one can be elected president more than twice.', q: [37], s: [S.am] },
    { id: 'boycott', y: '1955–1956', d: 'December 5, 1955 – December 20, 1956', t: 'Montgomery bus boycott', x: 'Black residents of Montgomery, Alabama, refused to ride the segregated buses. Martin Luther King, Jr. led the boycott.', p: ['king'], q: [112, 113], s: [['Stanford King Institute', 'https://kinginstitute.stanford.edu/montgomery-bus-boycott']] },
    { id: 'highway', y: '1956', d: 'June 29, 1956', t: 'Federal-Aid Highway Act', x: 'President Eisenhower signed the law that funded a large expansion of the Interstate highways.', p: ['eisenhower'], q: [107], s: [na('national-interstate-and-defense-highways-act')] },
    { id: 'chip', y: '1958', d: 'September 12, 1958', t: 'Integrated circuit', x: 'Jack Kilby showed the first integrated circuit (computer chip) at Texas Instruments. Robert Noyce developed one on his own at about the same time.', q: [118], s: [['German Patent and Trade Mark Office', 'https://www.dpma.de/en/explore/milestones/computer-pioneers/jack-kilby-integrated-circuit']] },
    { id: 'fifty', y: '1959', d: 'January 3 and August 21, 1959', t: 'Alaska and Hawaii make 50 states', x: 'Alaska became the 49th state and Hawaii the 50th. The flag with 50 stars was first used on July 4, 1960.', q: [122], s: [['Smithsonian', 'https://music.si.edu/spotlight/flag-day/flag-facts'], ['EBSCO', 'https://www.ebsco.com/research-starters/history/alaska-and-hawaii-gain-statehood']] },
    { id: 'march', y: '1963', d: 'August 28, 1963', t: 'March on Washington', x: 'More than 250,000 people marched for civil rights. Martin Luther King, Jr. gave his “I Have a Dream” speech at the Lincoln Memorial.', p: ['king'], q: [113, 112], s: [na('official-program-for-the-march-on-washington')] },
    { id: 'a24', y: '1964', d: 'January 23, 1964', t: '24th Amendment: no poll tax', x: 'People cannot be made to pay a tax to vote in federal elections.', q: [63], s: [S.am] },
    { id: 'cra', y: '1964–1965', d: 'July 2, 1964 and August 6, 1965', t: 'Civil Rights Act and Voting Rights Act', x: 'The first law banned discrimination in public places and jobs. The second protected the right to vote.', q: [112], s: [na('civil-rights-act'), na('voting-rights-act')] },
    { id: 'vietnam', y: '1965–1973', d: 'March 1965 – March 1973', t: 'U.S. combat troops in Vietnam', x: 'The first large U.S. ground combat unit landed in March 1965. The last U.S. troops left in March 1973.', q: [111, 100], s: [['National Archives', 'https://www.archives.gov/exhibits/remembering-vietnam-online-exhibit-episodes-9-12'], ['Vietnam War Commemoration', 'https://www.vietnamwar50th.com/1965_stemming_the_tide/U-S-Marines-Arrive-at-Da-Nang-South-Vietnam/']] },
    { id: 'moon', y: '1969', d: 'July 20, 1969', t: 'Americans land on the moon', x: 'Neil Armstrong and Buzz Aldrin walked on the moon during the Apollo 11 mission.', q: [118], s: [['NASA', 'https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/']] },
    { id: 'a26', y: '1971', d: 'July 1, 1971', t: '26th Amendment: voting at 18', x: 'Citizens 18 and older cannot be denied the vote because of age.', q: [63], s: [S.am] },
    { id: 'gulf', y: '1991', d: 'January–February 1991', t: 'Persian Gulf War', x: 'Iraq invaded Kuwait in August 1990. The United States and its allies forced the Iraqi military out.', q: [114, 100], s: [['U.S. State Department', 'https://history.state.gov/milestones/1989-1992/gulf-war']] }
  ]],
  ['Since 2000', [
    { id: 'sept11', y: '2001', d: 'September 11, 2001', t: 'September 11 attacks', x: 'Terrorists took over four planes. They hit the World Trade Center and the Pentagon, and one crashed in Pennsylvania. The attacks killed 2,977 people.', q: [115], s: [['Miller Center', 'https://www.millercenter.org/remembering-september-11/september-11-terrorist-attacks']] },
    { id: 'afghan', y: '2001–2021', d: 'October 7, 2001 – August 30, 2021', t: 'War in Afghanistan', x: 'U.S. military operations began less than a month after the September 11 attacks. The last U.S. military plane left in August 2021.', q: [116], s: [S.crs] },
    { id: 'iraq', y: '2003–2011', d: 'March 2003 – December 2011', t: 'War in Iraq', x: 'The U.S.-led war began in March 2003 and officially ended in December 2011.', q: [116], s: [S.crs] }
  ]]
];
// Pictures, from Wikimedia Commons, saved in timeline/<id>.jpg (people are p-<id>). u is the page name on Commons.
const IMG = {
  "p-franklin": {"w": 420, "h": 517, "cap": "Painted about 1785.", "by": "Public domain", "u": "File:Joseph_Siffrein_Duplessis_-_Benjamin_Franklin_-_Google_Art_Project.jpg"},
  "p-washington": {"w": 420, "h": 510, "cap": "Painted by Gilbert Stuart.", "by": "Public domain", "u": "File:Gilbert_Stuart_Williamstown_Portrait_of_George_Washington.jpg"},
  "p-jefferson": {"w": 420, "h": 501, "cap": "Painted in 1800.", "by": "Public domain", "u": "File:Official_Presidential_portrait_of_Thomas_Jefferson_(by_Rembrandt_Peale,_1800).jpg"},
  "p-jay": {"w": 420, "h": 543, "cap": "Painted in 1794.", "by": "Public domain", "u": "File:John_Jay_(Gilbert_Stuart_portrait).jpg"},
  "p-madison": {"w": 420, "h": 511, "cap": "Painted in 1816.", "by": "Public domain", "u": "File:James_Madison.jpg"},
  "p-hamilton": {"w": 420, "h": 521, "cap": "Painted in 1806, after his death.", "by": "Public domain", "u": "File:Alexander_Hamilton_(NPG).jpg"},
  "p-mott": {"w": 394, "h": 560, "cap": "Photo, 1870s.", "by": "Public domain", "u": "File:Lucretia_Mott,_signed_photo,_by_F._Gutekunst.jpg"},
  "p-truth": {"w": 404, "h": 560, "cap": "Photo, about 1870.", "by": "Public domain", "u": "File:Sojourner_Truth,_1870_(cropped,_restored).jpg"},
  "p-lincoln": {"w": 420, "h": 541, "cap": "Photo, 1863.", "by": "Public domain", "u": "File:Abraham_Lincoln_O-77_matte_collodion_print.jpg"},
  "p-stanton": {"w": 308, "h": 450, "cap": "Photo, about 1880.", "by": "Public domain", "u": "File:Elizabeth_Stanton.jpg"},
  "p-stone": {"w": 420, "h": 518, "cap": "Photo, between 1840 and 1860.", "by": "Public domain", "u": "File:Sm_lucy_stone_3d02055r.jpg"},
  "p-anthony": {"w": 420, "h": 538, "cap": "Photo, 1890.", "by": "Public domain", "u": "File:SB_Anthony_from_RoRaWW.jpg"},
  "p-tubman": {"w": 420, "h": 560, "cap": "Photo, 1868 or 1869.", "by": "Public domain", "u": "File:Carte-de-visite_portrait_of_Harriet_Tubman_(cropped).jpg"},
  "p-fdr": {"w": 420, "h": 560, "cap": "Photo, 1944.", "by": "Leon Perskie, CC BY 2.0", "u": "File:FDR-1944-Campaign-Portrait_(3x4_retouched,_cropped).jpg"},
  "p-eisenhower": {"w": 420, "h": 525, "cap": "Photo, 1959.", "by": "Public domain", "u": "File:Dwight_D._Eisenhower,_official_photo_portrait,_May_29,_1959.jpg"},
  "p-king": {"w": 420, "h": 560, "cap": "Photo, 1966.", "by": "Public domain", "u": "File:Martin_Luther_King,_Jr._and_Lyndon_Johnson_(cropped).jpg"},
  "native": {"w": 617, "h": 800, "cap": "A Native village in what is now North Carolina, painted in 1585 by John White, an English artist.", "by": "Public domain", "u": "File:North_carolina_algonkin-dorf.jpg", "alt": "Painting of an American Indian village with houses, fields, and people"},
  "africans": {"w": 500, "h": 524, "cap": "An artist’s idea of the event, drawn long afterward for a 1910 book.", "by": "Public domain", "u": "File:The_Leading_Facts_of_American_History_(1910)_-_The_First_Negro_Slaves_Brought_to_Virginia.png", "alt": "Drawing of captive Africans being brought ashore in Virginia"},
  "mayflower": {"w": 800, "h": 563, "cap": "Painted long after the event.", "by": "Public domain", "u": "File:The_Mayflower_Compact_1620_cph.3g07155.jpg", "alt": "Painting of colonists signing the Mayflower Compact on the ship"},
  "taxes": {"w": 800, "h": 771, "cap": "A proof sheet of one-penny tax stamps, 1765.", "by": "Public domain", "u": "File:Proof_sheet_of_one_penny_stamps_Stamp_Act_1765.jpg", "alt": "Sheet of British one-penny Stamp Act stamps"},
  "massacre": {"w": 710, "h": 800, "cap": "Paul Revere’s 1770 print.", "by": "Public domain", "u": "File:The_Boston_Massacre_MET_DT2086.jpg", "alt": "Print of British soldiers firing at a crowd in Boston"},
  "teaparty": {"w": 800, "h": 488, "cap": "Printed in 1846, more than 70 years later.", "by": "Public domain", "u": "File:Boston_Tea_Party_Currier_colored.jpg", "alt": "Print of colonists throwing tea chests from ships into Boston Harbor"},
  "coercive": {"w": 800, "h": 519, "cap": "A 1774 political cartoon. The woman stands for America, forced to drink tea.", "by": "Public domain", "u": "File:The_able_doctor,_or_America_swallowing_the_bitter_draught_(NYPL_Hades-248165-425086).jpg", "alt": "Cartoon of British leaders forcing tea into the mouth of a woman who stands for America"},
  "war": {"w": 800, "h": 623, "cap": "The fighting at Lexington, in a 1775 print.", "by": "Public domain", "u": "File:Battle_of_Lexington_Detail.jpg", "alt": "Print of British soldiers firing on colonists at Lexington"},
  "bunker": {"w": 800, "h": 527, "cap": "Painted by John Trumbull in 1786.", "by": "Public domain", "u": "File:The_Battle_of_Bunker%27s_Hill_Bridgeman_Images.jpg", "alt": "Painting of soldiers fighting at the Battle of Bunker Hill"},
  "post": {"w": 711, "h": 800, "cap": "Franklin, painted in 1778.", "by": "Public domain", "u": "File:Benjamin_Franklin_by_Joseph-Siffred_Duplessis.jpg", "alt": "Painting of Benjamin Franklin"},
  "varights": {"w": 686, "h": 800, "cap": "George Mason, who wrote it.", "by": "Public domain", "u": "File:George_Mason.jpg", "alt": "Painting of George Mason"},
  "declaration": {"w": 800, "h": 525, "cap": "Leaders present the Declaration to Congress. Painted in 1819.", "by": "Public domain", "u": "File:Declaration_of_Independence_(1819),_by_John_Trumbull.jpg", "alt": "Painting of Jefferson, Franklin, and others presenting the Declaration of Independence to Congress"},
  "trenton": {"w": 800, "h": 513, "cap": "Painted in 1851, 75 years later.", "by": "Public domain", "u": "File:Washington_Crossing_the_Delaware_by_Emanuel_Leutze,_MMA-NYC,_1851.jpg", "alt": "Painting of George Washington standing in a boat crossing an icy river with soldiers"},
  "saratoga": {"w": 800, "h": 530, "cap": "Painted by John Trumbull in 1821.", "by": "Public domain", "u": "File:Surrender_of_General_Burgoyne.jpg", "alt": "Painting of a British general surrendering to an American general at Saratoga"},
  "valley": {"w": 800, "h": 634, "cap": "Washington and the French officer Lafayette. Painted in 1907.", "by": "Public domain", "u": "File:Washington_and_Lafayette_at_Valley_Forge.jpg", "alt": "Painting of Washington and Lafayette on horses in the snow with soldiers at Valley Forge"},
  "articles": {"w": 496, "h": 800, "cap": "The first page of the document.", "by": "Public domain", "u": "File:Articles_page1.jpg", "alt": "First page of the Articles of Confederation"},
  "yorktown": {"w": 800, "h": 528, "cap": "Painted by John Trumbull in 1820.", "by": "Public domain", "u": "File:Surrender_of_Lord_Cornwallis.jpg", "alt": "Painting of the British army surrendering between lines of French and American soldiers"},
  "paris": {"w": 800, "h": 622, "cap": "An unfinished painting of the American negotiators.", "by": "Public domain", "u": "File:Treaty_of_Paris_by_Benjamin_West_1783.jpg", "alt": "Unfinished painting of American negotiators including John Jay, John Adams, and Benjamin Franklin"},
  "religion": {"w": 600, "h": 800, "cap": "Jefferson’s grave. The stone names him as the author of this law.", "by": "Public domain", "u": "File:Thomas_Jefferson%27s_Grave_Site.jpg", "alt": "The stone marker at Thomas Jefferson’s grave"},
  "compromise": {"w": 530, "h": 700, "cap": "Roger Sherman of Connecticut, one of the men who designed the compromise.", "by": "Public domain", "u": "File:Roger_Sherman_1721-1793_by_Ralph_Earl.jpeg", "alt": "Painting of Roger Sherman"},
  "constitution": {"w": 800, "h": 516, "cap": "Painted in 1940. Washington stands at the right.", "by": "Public domain", "u": "File:Scene_at_the_Signing_of_the_Constitution_of_the_United_States.jpg", "alt": "Painting of delegates signing the Constitution as George Washington stands on a platform"},
  "federalist": {"w": 432, "h": 700, "cap": "Title page of the first book edition, 1788.", "by": "Public domain", "u": "File:The_Federalist_(1st_ed,_1788,_vol_I,_title_page)_-_02.jpg", "alt": "Title page of The Federalist, 1788"},
  "first": {"w": 800, "h": 529, "cap": "Painted about 100 years later.", "by": "Public domain", "u": "File:Ramon_Elorriaga_-_Inauguration_of_George_Washington.jpg", "alt": "Painting of George Washington taking the oath of office"},
  "bank": {"w": 800, "h": 623, "cap": "The bank’s building in Philadelphia.", "by": "Public domain", "u": "File:First_Bank_of_the_United_States,_Philadelphia,_Pennsylvania_LCCN2011633532_(edited).jpg", "alt": "Photo of the First Bank of the United States building, with tall columns"},
  "rights": {"w": 752, "h": 800, "cap": "The original document at the National Archives. It lists 12 amendments, and 10 were approved in 1791.", "by": "Public domain", "u": "File:Bill_of_Rights_-_DPLA_-_a65f6d0b6210c18d17c596908ebcf270_(page_1).jpg", "alt": "The original handwritten Bill of Rights"},
  "louisiana": {"w": 800, "h": 563, "cap": "The land bought from France, on a map with today’s states.", "by": "William Morris, CC BY-SA 4.0", "u": "File:Louisiana_Purchase.png", "alt": "Map of the United States with the Louisiana Purchase highlighted"},
  "1812": {"w": 800, "h": 618, "cap": "The American ship USS Constitution fights a British ship in 1812.", "by": "Public domain", "u": "File:Thomas_Birch_-_Engagement_Between_the_%22Constitution%22_and_the_%22Guerri%C3%A8re%22.jpg", "alt": "Painting of two warships fighting at sea"},
  "banner": {"w": 800, "h": 586, "cap": "The attack on Fort McHenry.", "by": "Public domain", "u": "File:Ft._Henry_bombardement_1814.jpg", "alt": "Print of British ships firing on Fort McHenry"},
  "uva": {"w": 800, "h": 579, "cap": "The Rotunda at the university, in 2006.", "by": "Public domain", "u": "File:University_of_Virginia_Rotunda_2006.jpg", "alt": "Photo of the domed Rotunda building at the University of Virginia"},
  "mexican": {"w": 800, "h": 520, "cap": "The U.S. Army enters Mexico City in 1847.", "by": "Public domain", "u": "File:Nebel_Mexican_War_12_Scott_in_Mexico_City_(cropped).jpg", "alt": "Print of American soldiers entering the main square of Mexico City"},
  "seneca": {"w": 500, "h": 582, "cap": "Elizabeth Cady Stanton in 1848 with two of her sons.", "by": "Public domain", "u": "File:ElizabethCadyStanton-1848-Daniel-Henry.jpg", "alt": "Photo of Elizabeth Cady Stanton with two young sons"},
  "sumter": {"w": 800, "h": 514, "cap": "An 1861 print of the attack.", "by": "Public domain", "u": "File:Bombardment_of_Fort_Sumter.jpg", "alt": "Print of Fort Sumter under attack and burning"},
  "antietam": {"w": 800, "h": 577, "cap": "Printed in 1887.", "by": "Public domain", "u": "File:Thure_de_Thulstrup_-_Battle_of_Antietam.jpg", "alt": "Painting of soldiers fighting at the Battle of Antietam"},
  "emancipation": {"w": 800, "h": 488, "cap": "Lincoln reads a first version to his Cabinet. Painted in 1864.", "by": "Public domain", "u": "File:Emancipation_proclamation.jpg", "alt": "Painting of President Lincoln and his Cabinet around a table"},
  "gettysburg": {"w": 800, "h": 560, "cap": "Printed in 1887.", "by": "Public domain", "u": "File:Thure_de_Thulstrup_-_L._Prang_and_Co._-_Battle_of_Gettysburg_-_Restoration_by_Adam_Cuerden_(cropped).jpg", "alt": "Painting of soldiers and an officer on horseback at the Battle of Gettysburg"},
  "vicksburg": {"w": 800, "h": 586, "cap": "An attack during the siege. Printed in 1888.", "by": "Public domain", "u": "File:Thure_de_Thulstrup_-_Siege_of_Vicksburg_-_Assault_on_Fort_Hill.jpg", "alt": "Painting of Union soldiers attacking a fort at Vicksburg"},
  "address": {"w": 800, "h": 653, "cap": "A photo from that day. Lincoln is in the crowd near the center.", "by": "Public domain", "u": "File:Lincolnatgettysburg.jpg", "alt": "Photo of a large crowd at Gettysburg with President Lincoln near the center"},
  "sherman": {"w": 800, "h": 525, "cap": "Printed about 1868.", "by": "Public domain", "u": "File:F.O.C._Darley_and_Alexander_Hay_Ritchie_-_Sherman%27s_March_to_the_Sea.jpg", "alt": "Engraving of Sherman’s soldiers destroying railroad tracks as they march"},
  "appomattox": {"w": 800, "h": 487, "cap": "Lee and Grant.", "by": "Public domain", "u": "File:General_Robert_E._Lee_surrenders_at_Appomattox_Court_House_1865.jpg", "alt": "Painting of General Lee and General Grant at the surrender"},
  "assassination": {"w": 800, "h": 748, "cap": "An artist’s picture, made about 1900.", "by": "Public domain", "u": "File:Lincoln_assassination_slide_c1900_-_Restoration.jpg", "alt": "Picture of John Wilkes Booth shooting President Lincoln in a theater"},
  "juneteenth": {"w": 800, "h": 623, "cap": "A Juneteenth celebration in Texas in 1900.", "by": "Public domain", "u": "File:Emancipation_Day_celebration_-_1900-06-19.jpg", "alt": "Photo of Black Texans dressed up for a Juneteenth celebration in 1900"},
  "a13": {"w": 719, "h": 800, "cap": "The House of Representatives celebrates passing the amendment, in an 1865 newspaper.", "by": "Public domain", "u": "File:AdoptionOf13thAmendment.jpg", "alt": "Drawing of a cheering crowd in the House of Representatives"},
  "a14": {"w": 611, "h": 800, "cap": "The original document at the National Archives.", "by": "Public domain", "u": "File:14th_Amendment_Pg1of2_AC.jpg", "alt": "First page of the 14th Amendment"},
  "a15": {"w": 800, "h": 652, "cap": "An 1870 print that celebrated the amendment.", "by": "Public domain", "u": "File:15th-amendment-celebration-1870.jpg", "alt": "Print of a parade and scenes of Black Americans’ lives celebrating the 15th Amendment"},
  "bulb": {"w": 534, "h": 800, "cap": "One of Edison’s early light bulbs.", "by": "Terren, CC BY 2.0", "u": "File:Edison_Carbon_Bulb.jpg", "alt": "Photo of an early Edison light bulb"},
  "liberty": {"w": 630, "h": 800, "cap": "Painted in 1886.", "by": "Public domain", "u": "File:EdwardMoran-UnveilingTheStatueofLiberty1886Large.jpg", "alt": "Painting of ships and smoke around the new Statue of Liberty"},
  "spanish": {"w": 800, "h": 431, "cap": "Theodore Roosevelt’s soldiers, the Rough Riders, attack in Cuba.", "by": "Public domain", "u": "File:Charge_of_the_Rough_Riders_at_San_Juan_Hill.JPG", "alt": "Painting of American soldiers charging up a hill in Cuba"},
  "flight": {"w": 800, "h": 518, "cap": "The first flight. Orville is flying, and Wilbur is at the right.", "by": "Public domain", "u": "File:First_flight2.jpg", "alt": "Photo of the Wright brothers’ airplane just off the ground"},
  "a16": {"w": 529, "h": 800, "cap": "The original document at the National Archives.", "by": "Public domain", "u": "File:16th_Amendment_Pg1of1_AC.jpg", "alt": "The 16th Amendment document"},
  "assembly": {"w": 800, "h": 578, "cap": "Ford workers in 1913.", "by": "Public domain", "u": "File:Ford_assembly_line_-_1913_(restored).jpg", "alt": "Photo of workers building cars on Ford’s assembly line"},
  "ww1": {"w": 800, "h": 578, "cap": "American soldiers in France in 1918.", "by": "Public domain", "u": "File:AEF_marching_in_France.jpg", "alt": "Photo of American soldiers marching in France"},
  "a19": {"w": 800, "h": 499, "cap": "Women march in New York in 1917 to demand the vote.", "by": "Public domain", "u": "File:Suffragists_Parade_Down_Fifth_Avenue,_1917.JPG", "alt": "Photo of women marching with large signs for the right to vote"},
  "crash": {"w": 561, "h": 800, "cap": "A crowd outside the New York Stock Exchange in 1929.", "by": "Public domain", "u": "File:Crowd_outside_nyse.jpg", "alt": "Photo of a crowd on the street outside the New York Stock Exchange"},
  "fdrpres": {"w": 800, "h": 583, "cap": "Roosevelt takes the oath of office.", "by": "Public domain", "u": "File:Flickr_-_USCapitol_-_Franklin_D._Roosevelt%27s_First_Inauguration.jpg", "alt": "Photo of Franklin Roosevelt’s first inauguration at the Capitol"},
  "pearl": {"w": 800, "h": 568, "cap": "Taken from a Japanese plane during the attack.", "by": "Public domain", "u": "File:Attack_on_Pearl_Harbor_Japanese_planes_view.jpg", "alt": "Aerial photo of ships in Pearl Harbor under attack"},
  "dday": {"w": 800, "h": 644, "cap": "American soldiers land in France on D-Day.", "by": "Public domain", "u": "File:Into_the_Jaws_of_Death_23-0455M_edit.jpg", "alt": "Photo of soldiers leaving a landing boat and wading to the beach"},
  "ww2end": {"w": 800, "h": 627, "cap": "Japanese officials on the U.S. ship Missouri, September 2, 1945.", "by": "Public domain", "u": "File:Surrender_of_Japan_-_USS_Missouri_(restored).jpg", "alt": "Photo of Japanese officials standing on the deck of the USS Missouri at the surrender"},
  "coldwar": {"w": 800, "h": 554, "cap": "East Germans build the Berlin Wall in 1961. The wall became a symbol of the Cold War.", "by": "Public domain", "u": "File:Berlin_Wall_1961-11-20.jpg", "alt": "Photo of workers building the Berlin Wall"},
  "korea": {"w": 800, "h": 600, "cap": "A Korean girl and her brother pass a tank in 1951.", "by": "Public domain", "u": "File:KoreanWarRefugeeWithBaby_(cropped).jpg", "alt": "Photo of a girl carrying her little brother past a tank"},
  "a22": {"w": 563, "h": 800, "cap": "The original document at the National Archives.", "by": "Public domain", "u": "File:22nd_Amendment_Pg1of1_AC.jpg", "alt": "The 22nd Amendment document"},
  "boycott": {"w": 800, "h": 523, "cap": "The bus on which Rosa Parks refused to give up her seat, now in a museum.", "by": "Rmhermen, CC BY-SA 3.0", "u": "File:Rosa_Parks_Bus.jpg", "alt": "Photo of a 1950s Montgomery city bus in a museum"},
  "highway": {"w": 710, "h": 800, "cap": "A new Interstate highway in California in 1957.", "by": "Public domain", "u": "File:CA_58_I5_FHWA_1957_5776_14.jpg", "alt": "Aerial photo of a new freeway in California"},
  "fifty": {"w": 760, "h": 400, "cap": "Today’s flag, with one star for each state.", "by": "Public domain", "u": "File:Flag_of_the_United_States.svg", "alt": "The flag of the United States with 50 stars and 13 stripes"},
  "march": {"w": 524, "h": 800, "cap": "The crowd, seen from the Lincoln Memorial.", "by": "Public domain", "u": "File:Civil_rights_march_on_Washington,_D.C._from_Lincoln_(cropped).jpg", "alt": "Photo of a huge crowd around the Reflecting Pool with the Washington Monument behind"},
  "a24": {"w": 538, "h": 800, "cap": "The original document.", "by": "Public domain", "u": "File:24th_Amendment_Pg1of1_AC.jpg", "alt": "The 24th Amendment document"},
  "cra": {"w": 800, "h": 536, "cap": "President Johnson signs the Civil Rights Act. Martin Luther King, Jr. stands behind him.", "by": "Public domain", "u": "File:Lyndon_Johnson_signing_Civil_Rights_Act,_July_2,_1964.jpg", "alt": "Photo of President Johnson signing a law while Martin Luther King, Jr. and others watch"},
  "vietnam": {"w": 800, "h": 517, "cap": "U.S. Army helicopters in Vietnam in 1966.", "by": "Public domain", "u": "File:UH-1D_helicopters_in_Vietnam_1966.jpg", "alt": "Photo of Army helicopters and soldiers in a field in Vietnam"},
  "moon": {"w": 791, "h": 800, "cap": "Buzz Aldrin on the moon, photographed by Neil Armstrong.", "by": "Public domain", "u": "File:A_Man_on_the_Moon,_AS11-40-5903_(cropped).jpg", "alt": "Photo of astronaut Buzz Aldrin standing on the moon"},
  "a26": {"w": 536, "h": 800, "cap": "The original document.", "by": "Public domain", "u": "File:26th_Amendment_Pg1of1_AC.jpg", "alt": "The 26th Amendment document"},
  "gulf": {"w": 800, "h": 510, "cap": "U.S. planes over burning Kuwaiti oil wells in 1991.", "by": "Public domain", "u": "File:USAF_F-16A_F-15C_F-15E_Desert_Storm_edit2.jpg", "alt": "Photo of U.S. fighter jets flying over burning oil wells"},
  "sept11": {"w": 800, "h": 522, "cap": "The Pentagon, three days after the attack.", "by": "Public domain", "u": "File:Aerial_view_of_the_Pentagon_during_rescue_operations_post-September_11_attack.JPEG", "alt": "Aerial photo of the damaged Pentagon building"},
  "afghan": {"w": 800, "h": 533, "cap": "U.S. soldiers in Afghanistan in 2011.", "by": "Public domain", "u": "File:U.S._Army_firefight_in_Kunar.jpg", "alt": "Photo of U.S. soldiers in Afghanistan"},
  "iraq": {"w": 800, "h": 522, "cap": "U.S. tanks in Baghdad in 2003.", "by": "Public domain", "u": "File:UStanks_baghdad_2003.JPEG", "alt": "Photo of U.S. Army tanks in Baghdad"}
};
window.TIMELINE = { IMG, PEOPLE, ERAS };

let api, view = 'events';
const root = () => document.getElementById('v-timeline');
const pic = (id, cls, name) => {
  const m = IMG[id], { esc } = api;
  return m ? `<figure class="${cls}"><img src="timeline/${id}.jpg" alt="${esc(m.alt || 'Portrait of ' + name)}" width="${m.w}" height="${m.h}" loading="lazy" decoding="async"><figcaption>${esc(m.cap)} <a href="https://commons.wikimedia.org/wiki/${esc(m.u)}" target="_blank" rel="noopener">${esc(m.by)}</a></figcaption></figure>` : '';
};
function tests(o) {
  const { Q, answers, esc } = api;
  return `<details class="tl-q"><summary>On the test: ${o.q.length} question${o.q.length > 1 ? 's' : ''}</summary>${o.q.map(n => { const q = Q.find(x => x.n === n); return `<div><b>${n}. ${esc(q.q)}</b><ul>${answers(q).a.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>`; }).join('')}</details>
  <p class="tl-src">Source: ${o.s.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`).join(', ')}</p>`;
}
function eventCard(e) {
  const { esc } = api;
  return `<li class="tl-e" id="tl-${e.id}"><div class="tl-y">${esc(e.y)}</div><article class="card">${pic(e.id, 'tl-pic')}<h4>${esc(e.t)}</h4>${e.d ? `<p class="tl-d">${esc(e.d)}</p>` : ''}<p>${esc(e.x)}</p>${e.p ? `<div class="tl-people">${e.p.map(k => `<button data-person="${k}">${esc(PEOPLE[k].n)}</button>`).join('')}</div>` : ''}${tests(e)}</article></li>`;
}
function personCard(k) {
  const { esc } = api, p = PEOPLE[k];
  const ev = ERAS.flatMap(([, l]) => l).filter(e => e.p && e.p.includes(k));
  return `<article class="card tl-p" id="tl-p-${k}" tabindex="-1">${pic('p-' + k, 'tl-face', p.n)}<div><h4>${esc(p.n)}</h4><p class="tl-d">${esc(p.d)}</p><p>${esc(p.x)}</p>${ev.length ? `<div class="tl-people">${ev.map(e => `<button data-event="${e.id}">${esc(e.y)}: ${esc(e.t)}</button>`).join('')}</div>` : ''}${tests(p)}</div></article>`;
}
function draw() {
  const { esc } = api;
  root().innerHTML = `<h2 class="tl-h">History timeline</h2><p class="small">The events and people from the test, in order. Tap <b>On the test</b> to see the official questions and answers.</p>
  <div class="row tl-tog"><button data-view="events" aria-pressed="${view === 'events'}" class="${view === 'events' ? 'pri' : ''}">Events</button><button data-view="people" aria-pressed="${view === 'people'}" class="${view === 'people' ? 'pri' : ''}">People</button></div>` +
  (view === 'events'
    ? `<label class="tl-jump small">Jump to <select id="tlJump"><option value="">Choose a period</option>${ERAS.map(([n], i) => `<option value="${i}">${esc(n)}</option>`).join('')}</select></label>${ERAS.map(([n, l], i) => `<h3 class="tl-era" id="tl-era-${i}">${esc(n)}</h3><ol class="tl">${l.map(eventCard).join('')}</ol>`).join('')}`
    : `<div class="tl-ps">${Object.keys(PEOPLE).map(personCard).join('')}</div>`);
}
function go(id) { const el = document.getElementById(id); if (el) { el.scrollIntoView({ block: 'start' }); el.classList.add('tl-hit'); setTimeout(() => el.classList.remove('tl-hit'), 1600); } }
window.renderTimeline = a => {
  if (api) return;
  api = a; draw();
  root().addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.view) { view = d.view; draw(); root().querySelector(`[data-view=${view}]`).focus(); }
    else if (d.person) { view = 'people'; draw(); go('tl-p-' + d.person); }
    else if (d.event) { view = 'events'; draw(); go('tl-' + d.event); }
  });
  root().addEventListener('change', e => { if (e.target.id === 'tlJump' && e.target.value) go('tl-era-' + e.target.value); });
};
})();
