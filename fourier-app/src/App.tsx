import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function App() {
  const [numTerms, setNumTerms] = useState(5);

  const computeFourierCoefficients = (n: number) => {
    if (n === 0) {
      const a0 = (Math.PI ** 2) / 3;
      return { a0, an: 0, bn: 0 };
    }

    const an = 1 / (n ** 2);
    const bn = -Math.PI / n;

    return { a0: 0, an, bn };
  };

  const computeFourierSeries = (x: number, terms: number) => {
    const { a0 } = computeFourierCoefficients(0);
    let sum = a0 / 2;

    for (let n = 1; n <= terms; n++) {
      const { an, bn } = computeFourierCoefficients(n);
      sum += an * Math.cos(n * x) + bn * Math.sin(n * x);
    }

    return sum;
  };

  const originalFunction = (x: number) => {
    return Math.pow(Math.PI - x / 2, 2);
  };

  const generateData = () => {
    const data = [];
    const numPoints = 200;
    for (let i = 0; i <= numPoints; i++) {
      const x = (i / numPoints) * 2 * Math.PI;
      data.push({
        x: x,
        xLabel: x.toFixed(2),
        original: originalFunction(x),
        fourier: computeFourierSeries(x, numTerms),
      });
    }
    return data;
  };

  const data = generateData();

  const coefficients = [];
  const { a0 } = computeFourierCoefficients(0);
  coefficients.push({ n: 0, an: (a0 / 2).toFixed(6), bn: 'N/A' });
  for (let n = 1; n <= Math.min(numTerms, 10); n++) {
    const { an, bn } = computeFourierCoefficients(n);
    coefficients.push({
      n,
      an: an.toFixed(6),
      bn: bn.toFixed(6),
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">
            Fourier Series Expansion
          </h1>
          <p className="text-xl text-gray-700">
            f(x) = (π - x/2)² on [0, 2π]
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Mathematical Formulation</CardTitle>
            <CardDescription>
              The Fourier series expansion of the given function
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-6 rounded-lg space-y-3">
              <p className="text-lg font-semibold">Given Function:</p>
              <p className="text-base">f(x) = (π - x/2)² for 0 ≤ x ≤ 2π</p>
              <p className="text-base">f(x) = f(x + 2π) (periodic extension)</p>
              
              <p className="text-lg font-semibold mt-6">Fourier Series:</p>
              <p className="text-base">
                f(x) = a₀/2 + Σ[aₙcos(nx) + bₙsin(nx)]
              </p>
              
              <p className="text-lg font-semibold mt-6">Coefficients:</p>
              <div className="space-y-2">
                <p className="text-base">a₀ = (1/π)∫₀²π (π - x/2)² dx = π²/3</p>
                <p className="text-base">aₙ = (1/π)∫₀²π (π - x/2)²cos(nx) dx = 1/n²</p>
                <p className="text-base">bₙ = (1/π)∫₀²π (π - x/2)²sin(nx) dx = -π/n</p>
              </div>

              <p className="text-lg font-semibold mt-6">Final Expansion:</p>
              <p className="text-base">
                f(x) = π²/6 + Σ[cos(nx)/n² - (π/n)sin(nx)]
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Interactive Visualization</CardTitle>
            <CardDescription>
              Adjust the number of terms to see how the Fourier series approximates the original function
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Number of Terms: {numTerms}
                </label>
              </div>
              <Slider
                value={[numTerms]}
                onValueChange={(value) => setNumTerms(value[0])}
                min={1}
                max={50}
                step={1}
                className="w-full"
              />
            </div>

            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="x" 
                  label={{ value: 'x', position: 'insideBottom', offset: -5 }}
                  tickFormatter={(value) => value.toFixed(1)}
                />
                <YAxis label={{ value: 'f(x)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  formatter={(value: number) => value.toFixed(4)}
                  labelFormatter={(label) => `x = ${Number(label).toFixed(2)}`}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="original" 
                  stroke="#8884d8" 
                  name="Original f(x)" 
                  strokeWidth={2}
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="fourier" 
                  stroke="#82ca9d" 
                  name="Fourier Series" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fourier Coefficients</CardTitle>
            <CardDescription>
              Computed values for the first {Math.min(numTerms, 10)} terms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2">n</th>
                    <th className="border border-gray-300 px-4 py-2">aₙ</th>
                    <th className="border border-gray-300 px-4 py-2">bₙ</th>
                  </tr>
                </thead>
                <tbody>
                  {coefficients.map((coef) => (
                    <tr key={coef.n} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 text-center">
                        {coef.n}
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-center font-mono">
                        {coef.an}
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-center font-mono">
                        {coef.bn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-base">
                <strong>Convergence:</strong> As the number of terms increases, the Fourier series 
                approximation converges to the original function. The series converges uniformly 
                since the function is continuous and piecewise smooth.
              </p>
              <p className="text-base">
                <strong>Gibbs Phenomenon:</strong> At the boundaries (x = 0 and x = 2π), you may 
                observe slight oscillations due to the Gibbs phenomenon, which is characteristic 
                of Fourier series approximations near discontinuities in the derivative.
              </p>
              <p className="text-base">
                <strong>Rate of Convergence:</strong> The coefficients decay as 1/n² for aₙ and 
                1/n for bₙ, indicating relatively fast convergence of the series.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;
