using Microsoft.Extensions.Options;
using MongoDB.Driver;
using MamathaMetricsApi.Models;

namespace MamathaMetricsApi.Services;

public class UnidadeInsumoService
{
    private readonly IMongoCollection<UnidadeInsumoDto> _unidadeInsumoCollection;
    public UnidadeInsumoService(IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
    {
        var mongoClient = new MongoClient(mamathaMetricsDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mamathaMetricsDatabaseSettings.Value.DatabaseName);
        _unidadeInsumoCollection = mongoDatabase.GetCollection<UnidadeInsumoDto>(mamathaMetricsDatabaseSettings.Value.UnidadeInsumoCollectionName);
    }
    public async Task<List<UnidadeInsumoDto>> GetAsync() =>
        await _unidadeInsumoCollection.Find(_ => true).ToListAsync();
    public async Task<UnidadeInsumoDto?> GetAsync(string id) =>
        await _unidadeInsumoCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateAsync(UnidadeInsumoDto newUnidadeInsumo) =>
        await _unidadeInsumoCollection.InsertOneAsync(newUnidadeInsumo);
    public async Task UpdateAsync(string id, UnidadeInsumoDto updatedUnidadeInsumo) =>
        await _unidadeInsumoCollection.ReplaceOneAsync(x => x.Id == id, updatedUnidadeInsumo);
    public async Task RemoveAsync(string id) =>
        await _unidadeInsumoCollection.DeleteOneAsync(x => x.Id == id);

}
