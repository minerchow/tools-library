// 使用 React 的 JSX Transform，不需要显式导入 React
import { 
  truncate, 
  capitalize, 
  camelToKebab, 
  kebabToCamel,
  removeSpace,
  unique,
  chunk,
  findIndex,
  shuffle,
  difference,
  deepClone,
  merge,
  values,
  isEmptyObject,
  objectToQueryString,
  formatNumber,
  clamp,
  random,
  round,
  isInteger,
  formatDate,
  daysBetween,
  isToday,
  startOfDay,
  endOfDay
} from 'tools-library';

const App: React.FC = () => {
  // 字符串工具示例
  const stringExample = (
    <div>
      <h3>字符串工具</h3>
      <p>truncate('Hello World', 5): {truncate('Hello World', 5)}</p>
      <p>capitalize('hello'): {capitalize('hello')}</p>
      <p>camelToKebab('helloWorld'): {camelToKebab('helloWorld')}</p>
      <p>kebabToCamel('hello-world'): {kebabToCamel('hello-world')}</p>
      <p>removeSpace('  hello world  '): {removeSpace('  hello world  ')}</p>
      {/* <p>removeSpace('  hello world  ', true): {removeSpace('  hello world  ', true)}</p> */}
    </div>
  );

  // 数组工具示例
  const arrayExample = (
    <div>
      <h3>数组工具</h3>
      <p>unique([1, 2, 2, 3, 4, 4, 5]): [{unique([1, 2, 2, 3, 4, 4, 5])}]</p>
      <p>chunk([1, 2, 3, 4, 5, 6], 2): {JSON.stringify(chunk([1, 2, 3, 4, 5, 6], 2))}</p>
      {/* <p>findIndex([1, 2, 3, 4, 5], item => item > 3): {findIndex([1, 2, 3, 4, 5], (item) => item > 3)}</p> */}
      <p>shuffle([1, 2, 3, 4, 5]): [{shuffle([1, 2, 3, 4, 5])}]</p>
      <p>difference([1, 2, 3, 4], [3, 4, 5, 6]): [{difference([1, 2, 3, 4], [3, 4, 5, 6])}]</p>
    </div>
  );

  // 对象工具示例
  const obj = { a: 1, b: { c: 2 } };
  const clonedObj = deepClone(obj);
  const mergedObj = merge({ a: 1 }, { b: 2 });
  
  const objectExample = (
    <div>
      <h3>对象工具</h3>
      <p>deepClone: {JSON.stringify(clonedObj)}</p>
      <p>merge({JSON.stringify({ a: 1 })}, {JSON.stringify({ b: 2 })}): {JSON.stringify(mergedObj)}</p>
      <p>values({JSON.stringify({ a: 1, b: 2 })}): [{values({ a: 1, b: 2 })}]</p>
      <p>isEmptyObject({JSON.stringify({})}): {isEmptyObject({}).toString()}</p>
      <p>objectToQueryString({JSON.stringify({ name: 'test', age: 18 })}): {objectToQueryString({ name: 'test', age: 18 })}</p>
    </div>
  );

  // 数字工具示例
  const numberExample = (
    <div>
      <h3>数字工具</h3>
      <p>formatNumber(1234567): {formatNumber(1234567)}</p>
      <p>clamp(15, 0, 10): {clamp(15, 0, 10)}</p>
      <p>random(1, 10): {random(1, 10)}</p>
      <p>round(3.14159, 2): {round(3.14159, 2)}</p>
      <p>isInteger(5): {isInteger(5).toString()}</p>
    </div>
  );

  // 日期工具示例
  const now = new Date();
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  
  const dateExample = (
    <div>
      <h3>日期工具</h3>
      <p>formatDate(now, 'YYYY-MM-DD HH:mm:ss'): {formatDate(now, 'YYYY-MM-DD HH:mm:ss')}</p>
      <p>daysBetween(yesterday, now): {daysBetween(yesterday, now)}</p>
      <p>isToday(now): {isToday(now).toString()}</p>
      <p>startOfDay(now): {formatDate(startOfDay(now), 'YYYY-MM-DD HH:mm:ss')}</p>
      <p>endOfDay(now): {formatDate(endOfDay(now), 'YYYY-MM-DD HH:mm:ss')}</p>
    </div>
  );

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>工具库示例</h1>
      <div style={{ marginBottom: '30px' }}>{stringExample}</div>
      <div style={{ marginBottom: '30px' }}>{arrayExample}</div>
      <div style={{ marginBottom: '30px' }}>{objectExample}</div>
      <div style={{ marginBottom: '30px' }}>{numberExample}</div>
      <div style={{ marginBottom: '30px' }}>{dateExample}</div>
    </div>
  );
};

export default App;