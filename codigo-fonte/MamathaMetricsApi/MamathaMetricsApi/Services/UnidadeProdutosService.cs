using Microsoft.Extensions.Options;
using MongoDB.Driver;
using MamathaMetricsApi.Models;

namespace MamathaMetricsApi.Services;

public class UnidadeProdutosService
{
    private readonly IMongoCollection<UnidadeProdutoDto> _unidadeprodutosCollection;
    public UnidadeProdutosService(IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
    {
        var mongoClient = new MongoClient(mamathaMetricsDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mamathaMetricsDatabaseSettings.Value.DatabaseName);
        _unidadeprodutosCollection = mongoDatabase.GetCollection<UnidadeProdutoDto>(mamathaMetricsDatabaseSettings.Value.UnidadeProdutosCollectionName);
    }
    public async Task<List<UnidadeProdutoDto>> GetAsync() =>
        await _unidadeprodutosCollection.Find(_ => true).ToListAsync();
    public async Task<UnidadeProdutoDto?> GetAsync(string id) =>
        await _unidadeprodutosCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateAsync(UnidadeProdutoDto newUnidadeProduto) =>
        await _unidadeprodutosCollection.InsertOneAsync(newUnidadeProduto);
    public async Task UpdateAsync(string id, UnidadeProdutoDto updatedUnidadeProduto) =>
        await _unidadeprodutosCollection.ReplaceOneAsync(x => x.Id == id, updatedUnidadeProduto);
    public async Task RemoveAsync(string id) =>
        await _unidadeprodutosCollection.DeleteOneAsync(x => x.Id == id);

}
